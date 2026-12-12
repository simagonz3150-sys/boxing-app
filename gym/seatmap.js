/* =====================================================================
   座席表モジュール（seatmap.js）  ― ほかのアプリでもそのまま使えます
   ---------------------------------------------------------------------
   使い方：
     import { createSeatMap, LAYOUTS } from "./seatmap.js";
     const sm = createSeatMap(document.getElementById("box"), {
       layout: "ichinomiya",          // LAYOUTS のキー、または レイアウトのオブジェクト
       names: { "東-く-12": "山田 太郎" },   // 席ID → 名前
       canEdit: true,                 // 名前の登録・削除をさせるか
       onChange: (seatId, name) => {} // 登録・削除されたとき（name が "" なら削除）。保存はここで
     });
     sm.setNames({...})   // あとから名前を入れ替える（ほかの人の変更を反映するときなど）
     sm.search("く12")    // 検索して光らせる
     sm.destroy()         // 片付け
   席ID：「東-く-12」（方角-列-番号）、特別席は「特別-東-7」
   依存なし（素のJavaScript＋SVG）。スマホ向け。
   ===================================================================== */

/* ---- 会場レイアウト ---- */
export const LAYOUTS = {
  /* 一宮総合体育館（SOUL FIGHTING の座席表を写真から読み取り）。上＝西、下＝東、左＝南、右＝北 */
  ichinomiya: {
    name: "一宮総合体育館",
    corners: { red: "松田（赤）", blue: "畑中（青）" },
    classes: { r: ["特別席", "#d0453c"], g: ["VIP", "#5c9c5c"], y: ["RSS", "#f0d23c"], b: ["アリーナ", "#b9d3ea"] },
    special: { perSide: 14 },                       // リングまわりの特別席（各面）
    groups: [[1, 4], [5, 12], [13, 20], [21, 28], [29, 36], [37, 40]],   // 通路で区切られた番号のかたまり
    rows: {                                          // 列ごとの [最初の番号, 最後の番号, 色]
      あ: [[13, 28, "g"]], い: [[11, 12, "y"], [13, 28, "g"], [29, 30, "y"]], う: [[9, 32, "y"]],
      え: [[7, 12, "b"], [13, 28, "y"], [29, 34, "b"]], お: [[5, 12, "b"], [13, 28, "y"], [29, 36, "b"]],
      か: [[5, 12, "b"], [13, 28, "y"], [29, 36, "b"]], き: [[3, 12, "b"], [13, 28, "y"], [29, 38, "b"]],
      く: [[1, 40, "b"]], け: [[1, 40, "b"]], こ: [[1, 40, "b"]], さ: [[1, 40, "b"]], し: [[1, 40, "b"]], す: [[1, 40, "b"]],
    },
    rowGapAfter: 10,                                 // 10列目（こ）のあとに通路
    sides: [                                         // 方角・列の数・向き（0=下, 90=左, 180=上, 270=右）
      { k: "東", rows: 13, rot: 0 }, { k: "西", rows: 13, rot: 180 },
      { k: "南", rows: 10, rot: 90 }, { k: "北", rows: 10, rot: 270 },
    ],
  },
};
const KANA = ["あ","い","う","え","お","か","き","く","け","こ","さ","し","す","せ","そ","た","ち","つ","て","と"];

const CSS = `
.smap{--ink:#1b1915;--line:#e5e0d8;font-family:-apple-system,"Hiragino Sans","Noto Sans JP",sans-serif;color:var(--ink)}
.smap *{box-sizing:border-box}
.smap .sm-bar{display:flex;gap:6px;margin-bottom:6px}
.smap .sm-bar input{flex:1;min-width:0;font-size:16px;padding:11px 12px;border:1px solid var(--line);border-radius:12px;background:#fff}
.smap .sm-bar button,.smap .sm-zoom button{border:1px solid var(--line);background:#fff;border-radius:10px;font-weight:900;font-size:15px;min-width:44px;height:40px;padding:0 10px;color:var(--ink)}
.smap .sm-bar .sm-clr{background:var(--ink);color:#fff;border-color:var(--ink)}
.smap .sm-hint{font-size:12px;color:#6b6459;margin:0 2px 6px}
.smap .sm-res{font-size:13px;font-weight:800;margin:0 2px 6px;min-height:18px}
.smap .sm-hits{display:flex;flex-direction:column;gap:5px;margin-top:6px}
.smap .sm-hit{display:flex;align-items:center;gap:8px;flex-wrap:wrap;width:100%;text-align:left;border:1.5px solid #ff2d55;background:#fff5f7;border-radius:12px;padding:9px 11px;font:inherit;font-size:14px;font-weight:800;color:var(--ink)}
.smap .sm-hit b{font-weight:900}.smap .sm-hit span{margin-left:auto;background:#d22d2d;color:#fff;border-radius:99px;padding:3px 10px;font-size:12px}
.smap .sm-back{display:block;width:100%;margin-top:6px;border:1px solid var(--line);background:#fff;border-radius:12px;padding:9px;font:inherit;font-size:14px;font-weight:900;color:var(--ink)}
.smap .sm-zoom{display:flex;gap:6px;justify-content:flex-end;margin:0 0 6px}
.smap .sm-w{background:#fff;border-radius:16px;padding:6px;box-shadow:0 1px 4px rgba(0,0,0,.08);overflow:auto;-webkit-overflow-scrolling:touch;max-height:62vh}
.smap svg{width:100%;height:auto;display:block}
.smap .seat{stroke:#5c574e;stroke-width:.6;cursor:pointer}
.smap .seat.named{stroke:var(--ink);stroke-width:1.4}
.smap .dot{fill:var(--ink);pointer-events:none}
.smap .hit{animation:smglow .9s ease-in-out infinite alternate;stroke:#ff2d55;stroke-width:2.4}
@keyframes smglow{from{filter:drop-shadow(0 0 1px #ff2d55)}to{filter:drop-shadow(0 0 6px #ff2d55);fill:#ff8fa3}}
.smap .sel{stroke:#1a73e8;stroke-width:2.6}
.smap .lbl{font-size:8px;fill:#6b6459;font-weight:700;pointer-events:none}
.smap .sm-leg{display:flex;gap:10px;flex-wrap:wrap;font-size:12px;margin:8px 2px}
.smap .sm-leg i{display:inline-block;width:14px;height:10px;border-radius:2px;border:1px solid #5c574e;margin-right:4px;vertical-align:-1px}
.smap .sm-list h4{margin:10px 2px 6px;font-size:15px}
.smap .sm-li{display:flex;justify-content:space-between;gap:8px;background:#fff;border-radius:10px;padding:9px 11px;margin-bottom:6px;font-size:14px;border:1px solid var(--line);width:100%;font-family:inherit;text-align:left;color:var(--ink)}
.smap .sm-pop{position:fixed;left:10px;right:10px;bottom:10px;background:#fff;border-radius:18px;box-shadow:0 8px 30px rgba(0,0,0,.25);padding:14px;max-width:560px;margin:0 auto;display:none;z-index:60}
.smap .sm-pop h3{margin:0 0 4px;font-size:19px}.smap .sm-pop .nm{font-size:22px;font-weight:900;margin:8px 0}
.smap .sm-pop .r{display:flex;gap:6px;margin-top:8px}.smap .sm-pop input{flex:1;min-width:0;font-size:16px;padding:10px;border:1px solid var(--line);border-radius:10px}
.smap .sm-pop button{border:0;border-radius:10px;padding:10px 12px;font-weight:900;font-size:14px;font-family:inherit}
.smap .sm-p{background:#d22d2d;color:#fff}.smap .sm-g{background:#eee;color:var(--ink)}
`;
function injectCss(){ if(document.getElementById("smap-css")) return; const s = document.createElement("style"); s.id = "smap-css"; s.textContent = CSS; document.head.appendChild(s); }
const esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const norm = t => (t||"").replace(/[　\s]+/g," ").replace(/[０-９]/g, c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/[ァ-ン]/g, c=>String.fromCharCode(c.charCodeAt(0)-96)).trim().toLowerCase();

export function createSeatMap(root, opts = {}){
  injectCss();
  const L = typeof opts.layout === "string" ? LAYOUTS[opts.layout] : opts.layout;
  if(!L) throw new Error("座席レイアウトが見つかりません: " + opts.layout);
  let names = { ...(opts.names || {}) }; const canEdit = !!opts.canEdit;
  const SW = 10, SH = 11, AISLE = 7, RD = 15, NS = "http://www.w3.org/2000/svg";
  const G = L.groups, maxN = G[G.length-1][1];
  const gi = n => G.findIndex(g => n>=g[0] && n<=g[1]);
  const half = Math.floor(G.length/2), midN = G[half][0];
  const rawX = n => (n-1)*SW + gi(n)*AISLE;
  const mid = (rawX(midN-1) + SW + rawX(midN)) / 2;
  const xOf = n => rawX(n) - mid;
  const RING = 80, SPY = RING+12, START = RING+95;
  root.classList.add("smap");
  root.innerHTML = `<div class="sm-bar"><input class="sm-q" placeholder="🔍 席（例：東 く12）や名前で検索" autocomplete="off"><button type="button" class="sm-clr">✕ 消す</button></div>
    <p class="sm-hint">「く12」「西 あ 15」「特別席 3」や、登録した名前で探せます。見つかった席が光ります。</p>
    <div class="sm-res"></div>
    <div class="sm-zoom"><button type="button" class="sm-all">🔍 全体</button><button type="button" class="sm-zo">－</button><button type="button" class="sm-zi">＋</button></div>
    <div class="sm-w"><div class="sm-in"><svg viewBox="-460 -460 920 920"></svg></div></div>
    <div class="sm-leg">${Object.values(L.classes).map(([n,c])=>`<span><i style="background:${c}"></i>${esc(n)}</span>`).join("")}<span>● 名前を登録した席</span></div>
    <div class="sm-list"></div><div class="sm-pop"></div>`;
  const $ = s => root.querySelector(s), svg = $("svg"), W = $(".sm-w"), IN = $(".sm-in"), POP = $(".sm-pop");
  const el = (t, a, p = svg) => { const e = document.createElementNS(NS, t); for(const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const seats = [];
  const col = c => L.classes[c]?.[1] || "#ccc";
  /* --- 描画 --- */
  el("rect",{x:-RING,y:-RING,width:RING*2,height:RING*2,fill:"#fff",stroke:"#1b1915","stroke-width":2,rx:3});
  el("text",{x:0,y:5,"text-anchor":"middle","font-size":15,"font-weight":900}).textContent = "リング";
  if(L.corners){ el("circle",{cx:-RING+6,cy:-RING+6,r:8,fill:"#d0453c"}); el("circle",{cx:RING-6,cy:RING-6,r:8,fill:"#2a6fdb"});
    el("text",{x:-RING+16,y:-RING+20,class:"lbl","font-size":11}).textContent = L.corners.red||""; el("text",{x:RING-16,y:RING-12,class:"lbl","font-size":11,"text-anchor":"end"}).textContent = L.corners.blue||""; }
  L.sides.forEach(sd=>{
    const g = el("g",{transform:`rotate(${sd.rot})`});
    if(L.special){ const n = L.special.perSide; for(let i=1;i<=n;i++){ const x = (i-(n+1)/2)*SW, id = `特別-${sd.k}-${i}`;
      seats.push({id, label:`特別席 ${sd.k} ${i}番`, sp:true, side:sd.k, row:"", n:i, g, el: el("rect",{x:x-SW/2+.5,y:SPY,width:SW-1,height:SH-1,class:"seat",fill:col("r"),"data-id":id},g)}); } }
    KANA.slice(0, sd.rows).forEach((kn, ri)=>{ const y = START + ri*RD + (L.rowGapAfter && ri>=L.rowGapAfter ? 14 : 0);
      el("text",{x:xOf(1)-14,y:y+8,class:"lbl"},g).textContent = kn;
      (L.rows[kn]||[]).forEach(([a,b,c])=>{ for(let n=a;n<=b;n++){ const id = `${sd.k}-${kn}-${n}`;
        seats.push({id, label:`${sd.k} ${kn}列 ${n}番`, sp:false, side:sd.k, row:kn, n, g, el: el("rect",{x:xOf(n)+.5,y,width:SW-1,height:SH-1,class:"seat",fill:col(c),"data-id":id},g)}); } }); });
  });
  const pos = {0:[0,425],180:[0,-425],90:[-425,0],270:[425,0]};
  L.sides.forEach(sd=>{ const [x,y] = pos[sd.rot]||[0,0]; el("rect",{x:x-34,y:y-28,width:68,height:56,rx:14,fill:"#1b1915"}); el("text",{x,y:y+15,"text-anchor":"middle","font-size":44,"font-weight":900,fill:"#fff"}).textContent = sd.k; });
  const byId = Object.fromEntries(seats.map(s=>[s.id, s]));
  /* --- 名前の印と一覧 --- */
  function drawNames(){
    svg.querySelectorAll(".dot").forEach(d=>d.remove());
    seats.forEach(s=>{ s.el.classList.toggle("named", !!names[s.id]); if(names[s.id]) el("circle",{cx:+s.el.getAttribute("x")+(SW-1)/2, cy:+s.el.getAttribute("y")+(SH-1)/2, r:2.2, class:"dot"}, s.g); });
    const ks = Object.keys(names).filter(k=>byId[k]);
    $(".sm-list").innerHTML = ks.length ? `<h4>名前を登録した席（${ks.length}）</h4>` + ks.sort((a,b)=>byId[a].label.localeCompare(byId[b].label,"ja")).map(k=>`<button type="button" class="sm-li" data-go="${esc(k)}"><b>${esc(names[k])}</b><span>${esc(byId[k].label)}</span></button>`).join("") : "";
  }
  /* --- 拡大・中心に移動 --- */
  let Z = 1;
  const setZ = z => { Z = Math.max(1, Math.min(4, z)); const base = W.clientWidth - 12; svg.style.width = Z>1 ? (Z*base)+"px" : "100%"; IN.style.padding = Z>1 ? "40vh 45vw" : "0"; IN.style.display = Z>1 ? "inline-block" : "block"; };
  const showAll = () => { setZ(1); W.scrollTo({left:0, top:0}); };
  function focus(s){ if(Z<2.5) setZ(2.5);
    setTimeout(()=>{ let wr = W.getBoundingClientRect(); const scroller = root.closest("[data-smap-scroll]") || null;
      // 検索欄・結果（登録ボタン・戻るボタン）が見えたままになるよう、座席表のいちばん上を画面の上にそろえる
      const rt = root.getBoundingClientRect().top;
      if(scroller){ const bar = [...scroller.children].find(c=>getComputedStyle(c).position==="sticky"); scroller.scrollTop += rt - scroller.getBoundingClientRect().top - (bar ? bar.offsetHeight : 0) - 6; }
      else if(rt<0 || rt>140) window.scrollTo({top: scrollY + rt - 10});
      wr = W.getBoundingClientRect(); const r = s.el.getBoundingClientRect();
      const cx = r.left-wr.left+W.scrollLeft+r.width/2, cy = r.top-wr.top+W.scrollTop+r.height/2;
      const pt = POP.style.display==="block" ? POP.getBoundingClientRect().top : innerHeight;
      const visH = Math.max(120, Math.min(wr.bottom, pt) - wr.top);
      W.scrollTo({left: cx - W.clientWidth/2, top: cy - visH/2, behavior:"smooth"}); }, 80); }
  /* --- 検索 --- */
  function search(qRaw){
    const q = norm(qRaw); seats.forEach(s=>s.el.classList.remove("hit")); const res = $(".sm-res");
    if(!q){ res.textContent = ""; return []; }
    const m = q.match(/^(特別席?)?\s*(東|西|南|北)?\s*([ぁ-ん])?\s*列?\s*(\d+)?\s*番?$/);
    let hits = [];
    if(m && (m[1]||m[2]||m[3]||m[4])) hits = seats.filter(s=>(m[1] ? s.sp : (m[3] ? !s.sp : true)) && (!m[2]||s.side===m[2]) && (!m[3]||s.row===m[3]) && (!m[4]||s.n===+m[4]));
    hits = [...new Set([...hits, ...seats.filter(s=>names[s.id] && norm(names[s.id]).includes(q))])];
    hits.forEach(s=>s.el.classList.add("hit"));
    res.innerHTML = hits.length ? `✨ ${hits.length}席 見つかりました`
      + (hits.length<=6 ? `<div class="sm-hits">${hits.map(s=>`<button type="button" class="sm-hit" data-open="${esc(s.id)}">💺 ${esc(s.label)}${names[s.id] ? `<b>👤 ${esc(names[s.id])}</b>` : ""}<span>${canEdit ? (names[s.id] ? "✏️ 変更" : "✏️ 名前を登録") : "見る"}</span></button>`).join("")}</div>` : `<div class="sm-hint" style="margin:4px 0 0">もう少しくわしく入れると、ここから名前を登録できます（例：東 く12）</div>`)
      + `<button type="button" class="sm-back">↩ 検索をやめて全体に戻る</button>`
      : `見つかりません<button type="button" class="sm-back">↩ 全体に戻る</button>`;
    if(hits.length===1) focus(hits[0]);
    return hits.map(s=>s.id);
  }
  /* --- 席の表示・登録 --- */
  function openPop(s){
    root.querySelectorAll(".sel").forEach(e=>e.classList.remove("sel")); s.el.classList.add("sel");
    const nm = names[s.id] || "";
    POP.innerHTML = `<h3>💺 ${esc(s.label)}</h3>${nm ? `<div class="nm">👤 ${esc(nm)}</div>` : `<div class="sm-hint" style="margin:6px 0">まだ誰も登録されていません</div>`}
      ${canEdit ? `<div class="r"><input class="sm-pn" value="${esc(nm)}" placeholder="この席の人の名前" maxlength="40"><button type="button" class="sm-p sm-ps">登録</button></div>` : ""}
      <div class="r">${canEdit && nm ? `<button type="button" class="sm-g sm-pd">登録を消す</button>` : ""}<span style="flex:1"></span><button type="button" class="sm-g sm-pc">閉じる</button></div>`;
    POP.style.display = "block";
    const set = v => { if(v) names[s.id] = v; else delete names[s.id]; drawNames(); openPop(s); search($(".sm-q").value); try{ opts.onChange && opts.onChange(s.id, v||""); }catch(e){ console.error(e); } };
    POP.querySelector(".sm-ps")?.addEventListener("click", ()=>set(POP.querySelector(".sm-pn").value.trim()));
    POP.querySelector(".sm-pd")?.addEventListener("click", ()=>set(""));
    POP.querySelector(".sm-pc").addEventListener("click", ()=>{ POP.style.display = "none"; s.el.classList.remove("sel"); showAll(); });
  }
  svg.addEventListener("click", e=>{ const id = e.target.getAttribute && e.target.getAttribute("data-id"); if(!id) return; const s = byId[id]; openPop(s); if(names[id]) focus(s); });
  $(".sm-list").addEventListener("click", e=>{ const b = e.target.closest("[data-go]"); if(!b) return; const s = byId[b.dataset.go]; $(".sm-q").value = names[s.id]; search(names[s.id]); openPop(s); focus(s); });
  $(".sm-q").addEventListener("input", e=>search(e.target.value));
  const reset = ()=>{ $(".sm-q").value = ""; search(""); POP.style.display = "none"; root.querySelectorAll(".sel").forEach(e=>e.classList.remove("sel")); showAll(); };
  $(".sm-clr").addEventListener("click", reset);
  $(".sm-res").addEventListener("click", e=>{
    if(e.target.closest(".sm-back")){ reset(); return; }
    const b = e.target.closest("[data-open]"); if(!b) return; const s = byId[b.dataset.open]; openPop(s); focus(s);
    setTimeout(()=>POP.querySelector(".sm-pn")?.focus(), 400); });
  $(".sm-zi").addEventListener("click", ()=>setZ(Z+0.75)); $(".sm-zo").addEventListener("click", ()=>setZ(Z-0.75));
  $(".sm-all").addEventListener("click", ()=>{ showAll(); POP.style.display = "none"; root.querySelectorAll(".sel").forEach(e=>e.classList.remove("sel")); });
  drawNames();
  return {
    setNames(n){ names = { ...(n||{}) }; drawNames(); search($(".sm-q").value); },
    getNames(){ return { ...names }; },
    search(q){ $(".sm-q").value = q; return search(q); },
    seatIds(){ return seats.map(s=>s.id); },
    destroy(){ root.innerHTML = ""; root.classList.remove("smap"); },
  };
}
