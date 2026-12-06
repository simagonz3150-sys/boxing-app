/* ボクシングモバイル（boxmob.jp/sp/gym/）から全国ジム・所属プロ選手を集める。
   boxmob.jp のページ上で実行する（同じサイト内なので読める）。結果は window.__GYMDB に入る。
   使い方： const m = await import('https://simagonz3150-sys.github.io/boxing-app/gym/tools/gymscrape.js?v=3'); m.start(); → m.status() で進み具合 */
const SJIS = new TextDecoder("shift_jis");
const job = window.__GJOB = window.__GJOB || {phase:"idle", done:0, total:0, err:[], gyms:[], boxers:{}};
async function getDoc(url, tries=3){
  for(let k=0;k<tries;k++){
    try{ const r = await fetch(url, {credentials:"omit"}); if(!r.ok) throw new Error(r.status); const html = SJIS.decode(await r.arrayBuffer()); if(/緊急メンテナンス/.test(html)) throw new Error("メンテ中"); return new DOMParser().parseFromString(html, "text/html"); }
    catch(e){ if(k===tries-1) throw e; await new Promise(r=>setTimeout(r, 1500*(k+1))); }
  }
}
/* 相手サイトに負担をかけないよう、1件ずつ・間をあけて読む（n は無視して常に1件ずつ） */
const GAP_MS = 0;   // 1件ずつ順番に読む（同時には読まない）。1ページ7〜10秒かかるので、それ自体が間隔になる
async function pool(items, n, fn){
  let i = 0; const run = async ()=>{ while(i < items.length && !job.stop){ const k = i++; try{ await fn(items[k], k); }catch(e){ job.err.push(String(e).slice(0,80)); if(/50\d|メンテ/.test(String(e))) { job.stop = true; job.phase = "stopped"; } } job.done++; if(GAP_MS) await new Promise(r=>setTimeout(r, GAP_MS)); } };
  await run();
}
const txt = el => (el?.textContent||"").replace(/[\s　]+/g," ").trim();
function parseRecord(s){
  const m = (s||"").match(/(\d+)戦(\d+)勝(?:\((\d+)KO\))?(?:(\d+)敗(?:\((\d+)KO\))?)?(?:(\d+)分)?/);
  return m ? {f:+m[1], w:+m[2], ko:+(m[3]||0), l:+(m[4]||0), d:+(m[6]||0)} : {f:0,w:0,ko:0,l:0,d:0};
}
function orgOf(s){
  if(/^日本/.test(s)) return "J";
  if(/Asia|アジア|OPBF|東洋|Pan ?Pacific|パンパシ|AP|ユース|Inter/i.test(s) && !/^(WBA|WBC|IBF|WBO)[^A-Za-z]*級(\d+位|王者)$/.test(s)) return "R";
  if(/^(WBA|WBC|IBF|WBO)/.test(s)) return "W";
  return "R";
}
function parseRanks(line){
  const out = {titles:[], ranks:[]};
  (line||"").replace(/WBO Asia Pacific/g,"WBO-AP").replace(/WBA Asia/g,"WBAアジア").match(/.+?(暫定王者|スーパー王者|王者|\d+位)/g)?.forEach(p=>{
    p = p.trim(); if(/王者$/.test(p)) out.titles.push(p); else out.ranks.push([orgOf(p), p]);
  });
  return out;
}
export function stop(){ job.stop = true; return "stopping"; }
export function status(){ return `${job.phase} ${job.done}/${job.total} gyms:${job.gyms.length} boxers:${Object.keys(job.boxers).length} err:${job.err.length}`; }
export async function start(opts={}){
  if(job.phase!=="idle" && !opts.force) return status();
  Object.assign(job, {stop:false, phase:"list", done:0, total:0, err:[], gyms:[], boxers:{}});
  const top = location.pathname.startsWith("/sp/gym/") && document.querySelector("dl.accordion") ? document : await getDoc("https://boxmob.jp/sp/gym/");
  const list = [];
  top.querySelectorAll("dl.accordion").forEach(dl=>{
    const m = txt(dl.querySelector(":scope > dt")).match(/(北海道|東京都|京都府|大阪府|[^\s　]{2,3}県)\s*(\[|\(|（)/); if(!m) return;
    dl.querySelectorAll(":scope > dd a").forEach(a=>{ const url = new URL(a.getAttribute("href")||"", "https://boxmob.jp/sp/gym/").href; if(/gym\.html/.test(url) && txt(a) && !list.some(x=>x.url===url)) list.push({pref:m[1], name:txt(a), url}); });
  });
  if(opts.limit) list.splice(opts.limit);
  if(opts.only) { const keep = list.filter(g=>opts.only.includes(g.name)); list.length = 0; list.push(...keep); }
  job.phase = "gyms"; job.total = list.length; job.done = 0;
  const brefs = [];
  await pool(list, 12, async (g)=>{
    const d = await getDoc(g.url);
    const body = d.body.innerHTML.replace(/<(script|style)[\s\S]*?<\/\1>/g,"").replace(/<br\s*\/?>/g,"\n").replace(/<\/(dt|dd|div|p|li|tr|h\d)>/g,"\n").replace(/<[^>]+>/g,"\n").replace(/&amp;/g,"&").replace(/&nbsp;/g," ");
    const lines = body.split("\n").map(s=>s.replace(/[\s　]+/g," ").trim()).filter(Boolean);
    const val = k => { const i = lines.indexOf(k); return i>=0 && lines[i+1] ? lines[i+1] : ""; };
    const gym = {id: new URL(g.url).searchParams.get("gid")||"", n:g.name, pref:g.pref, boss:val("会長"), addr:val("住所"), tel:val("電話番号"), hours:val("時間"), access:val("アクセス"), hp:val("ホームページ"), memo:val("メモ").slice(0,140), pros:[]};
    if(/^https?:/.test(gym.access) || gym.access===gym.hp) gym.access = "";
    if(!/^https?:\/\//.test(gym.hp)) gym.hp = "";
    d.querySelectorAll(".ranking").forEach(r=>{
      const top = r.querySelector(".ranking_right_top"); const rec = txt(top?.querySelector("span")); const wc = txt(top).replace(rec,"").replace(/[・]/g,"").trim();
      if(!/級/.test(wc) || /^U-/.test(wc)) return;   // JCL（U-18など）は除く
      const a = r.querySelector(".ranking_right_bottom a"); if(!a) return;
      const bu = new URL(a.getAttribute("href"), g.url); const bid = [...bu.searchParams.values()][0] || bu.href;
      const age = (txt(r.querySelector(".ranking_right_bottom")).match(/\((\d+)\)/)||[])[1]||"";
      const rr = parseRecord(rec);
      job.boxers[bid] = {id:bid, n:txt(a), wc, age:+age||0, ...rr, g:gym.id||gym.n, c:"", t:[], r:[]};
      gym.pros.push(bid); if(rr.w >= 3 || rr.f >= 6) brefs.push({bid, url:bu.href}); else job.boxers[bid].c = "C";   // 3勝未満はC級（ページを見ない）
    });
    job.gyms.push(gym);
  });
  job.phase = "boxers"; job.total = brefs.length; job.done = 0;
  await pool(brefs, 12, async ({bid, url})=>{
    const d = await getDoc(url, 2); d.querySelectorAll("script,style,noscript").forEach(x=>x.remove());
    const t = (d.body.textContent||"").replace(/[ \t　]+/g," ");
    const i = t.indexOf("過去の試合結果"); const b = job.boxers[bid];
    if(i>0){ const before = t.slice(Math.max(0,i-400), i).split("\n").map(s=>s.trim()).filter(Boolean); const last = before[before.length-1]||"";
      if(/(位|王者)$/.test(last)){ const pr = parseRanks(last); b.t = pr.titles; b.r = pr.ranks; } }
    let mx = 0; (t.slice(i>0?i:0).match(/(\d+)回戦\]/g)||[]).forEach(s=>{ mx = Math.max(mx, parseInt(s)); });
    b.mr = mx; b.c = mx>=8 ? "A" : mx>=6 ? "B" : "C";
  });
  job.phase = "geo"; job.total = job.gyms.length; job.done = 0;
  await pool(job.gyms, 4, async (g)=>{
    if(!g.addr) return;
    const q = (g.addr.startsWith(g.pref) || /^(東京都|北海道|京都府|大阪府|.{2,3}県)/.test(g.addr)) ? g.addr : g.pref + g.addr;
    const r = await fetch("https://msearch.gsi.go.jp/address-search/AddressSearch?q=" + encodeURIComponent(q.replace(/\s.*$/,""))); const j = await r.json();
    if(j && j[0]){ const [lng, lat] = j[0].geometry.coordinates; g.lat = +lat.toFixed(5); g.lng = +lng.toFixed(5); }
  });
  job.phase = "done";
  window.__GYMDB = {at: new Date().toISOString(), gyms: job.gyms, boxers: job.boxers};
  return status();
}

/* MBGアプリ（#gymimport で開いた窓）にデータを渡す。アプリ側で管理者ログイン済みなら meta/gymdb_* に保存される */
export const APP_URL = "https://simagonz3150-sys.github.io/boxing-app/gym/#gymimport";
export function openApp(){ window.__APPW = window.open(APP_URL, "mbgimport"); return !!window.__APPW; }
export function sendToApp(timeoutMs = 10*60*1000){
  return new Promise((resolve)=>{
    const w = window.__APPW; if(!w || w.closed){ resolve({ok:false, err:"アプリの窓がありません"}); return; }
    const data = {type:"mbg-gymdb", at: window.__GYMDB?.at, gyms: window.__GYMDB?.gyms, boxers: window.__GYMDB?.boxers};
    let sent = false;
    const on = e=>{
      if(!/simagonz3150-sys\.github\.io$/.test(new URL(e.origin).host)) return;
      if(e.data?.type==="mbg-ready" && !sent){ sent = true; w.postMessage(data, e.origin); }
      if(e.data?.type==="mbg-saved"){ window.removeEventListener("message", on); localStorage.setItem("mbg_gymdb_last", JSON.stringify({at:new Date().toISOString(), ...e.data})); resolve(e.data); }
    };
    window.addEventListener("message", on);
    setTimeout(()=>{ window.removeEventListener("message", on); resolve({ok:false, err:"時間切れ"}); }, timeoutMs);
  });
}
/* 指定時刻（日本時間 "HH:MM"）に集め始め、終わったらアプリへ渡す */
export function overnight(hhmm = "01:00"){
  const [hh, mm] = hhmm.split(":").map(Number); const now = new Date();
  const jst = new Date(now.getTime() + 9*3600e3); const target = new Date(Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth(), jst.getUTCDate(), hh-9, mm));
  if(target <= now) target.setUTCDate(target.getUTCDate()+1);
  job.phase = "waiting " + target.toISOString(); job.planned = target.toISOString();
  setTimeout(async ()=>{ job.phase = "idle"; await start({force:true}); if(job.phase==="done"){ job.phase = "sending"; const r = await sendToApp(); job.phase = r.ok ? "saved" : "send-failed"; job.result = r; } }, target - now);
  return job.phase;
}
