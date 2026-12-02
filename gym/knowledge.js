/* MBGアプリ「知識」ページ（ボクシングの基礎知識）
   内容はボクシングモバイル「基礎知識」をもとに、JBC・日本ボクシング連盟・各報道などで最新の情報を確かめて、わかりやすく書き直したもの。
   window.MBG_KNOW(sub) が各タブのHTMLを返す。 */
(function(){
const SRC = {
  bm:   ["ボクシングモバイル「基礎知識」（階級・ルール・用語解説）", "https://boxmob.jp/sp/knowledge.html"],
  jbcW: ["JBC「オーバーウエイト（体重超過）に関する規定」", "https://jbc.or.jp/wp_jbc/wp-content/uploads/2024/05/k20210526.pdf"],
  bnRule:["ボクシングニュース「JBCルールブック改定 計量、契約などに新条文」", "https://boxingnews.jp/news/68202/"],
  nkAge:["日本経済新聞「JBC、年齢制限撤廃 ボクサーライセンス」(2023年7月)", "https://www.nikkei.com/article/DGKKZO72884760Z10C23A7UU2000/"],
  num:  ["Number Web「プロテストの受験資格」", "https://number.bunshun.jp/articles/-/857880"],
  spaia:["SPAIA「プロボクシングライセンスのC級・B級・A級とは」", "https://spaia.jp/column/boxing/17573"],
  ring10:["The Ring「JBC、OPBF・WBOアジアパシフィック戦を10回戦に」(2025年8月)", "https://ringmagazine.com/en/news/japanese-officials-promise-to-take-action-after-deaths-of-two-fighters-on-same-card-1"],
  jabf: ["日本ボクシング連盟「階級変更に関する通達」(2025年3月)", "https://jabf-revival.com/wp-content/uploads/2025/03/post_12312-1.pdf"],
  wbLA: ["World Boxing「LA28は男女7階級ずつ」(2025年4月)", "https://worldboxing.org/ioc-confirms-gender-parity-in-boxing-at-la28-with-seven-weight-classes-for-both-men-and-women/"],
  bcLA: ["Boxing Canada「LA2028の階級」", "https://boxingcanada.org/annoucements/la2028-olympic-weight-classes-announced/"],
  wba:  ["Wikipedia「World Boxing Association」", "https://en.wikipedia.org/wiki/World_Boxing_Association"],
  wbc:  ["Wikipedia「World Boxing Council」", "https://en.wikipedia.org/wiki/World_Boxing_Council"],
  ibf:  ["Wikipedia「International Boxing Federation」", "https://en.wikipedia.org/wiki/International_Boxing_Federation"],
  wbo:  ["Wikipedia「World Boxing Organization」", "https://en.wikipedia.org/wiki/World_Boxing_Organization"],
  jbc:  ["Wikipedia「日本ボクシングコミッション」", "https://ja.wikipedia.org/wiki/%E6%97%A5%E6%9C%AC%E3%83%9C%E3%82%AF%E3%82%B7%E3%83%B3%E3%82%B0%E3%82%B3%E3%83%9F%E3%83%83%E3%82%B7%E3%83%A7%E3%83%B3"],
  wboap:["デイリースポーツ「WBOアジアパシフィック王座承認の意味」(2017年)", "https://www.daily.co.jp/opinion-d/2017/07/22/0010392786.shtml"],
  opbf: ["Wikipedia「Oriental and Pacific Boxing Federation」", "https://en.wikipedia.org/wiki/Oriental_and_Pacific_Boxing_Federation"],
  zEspn:["ESPN「What is Zuffa Boxing?」", "https://www.espn.com/boxing/story/_/id/47682008/what-zuffa-boxing-fighters-format-rules-more-details-callum-walsh-carlos-ocampo"],
  z247: ["Boxing 247「Zuffa Boxing、8階級の王座制度」(2026年2月)", "https://www.boxing247.com/boxing-news/zuffa-boxing-confirms-eight-weight-divisions-for-championship-system/301642"],
  zPara:["Paramount+「Zuffa Boxing: Everything You Need To Know」", "https://www.paramountplus.com/sneak-peak/everything-you-need-to-know-about-zuffa-boxing/"],
  zWiki:["Wikipedia「List of Zuffa Boxing world champions」", "https://en.wikipedia.org/wiki/List_of_Zuffa_Boxing_world_champions"],
  zIbf: ["Boxing Insider「現在の世界王者」（IBFがOpetaiaの王座を剥奪）", "https://www.boxinginsider.com/headlines/current-boxing-champions/"],
};
const src = keys => `<div class="kn-src"><b>📚 情報元</b>${keys.map(k=>`<a href="${SRC[k][1]}" target="_blank" rel="noopener">${SRC[k][0]}</a>`).join("")}<span class="kn-src-note">※2026年12月時点で確認した内容です。ルールは変わることがあるので、試合や手続きの前には会長・JBCの最新の案内を確かめてください。</span></div>`;
const card = (title, body, cls="") => `<div class="card kn-card ${cls}"><div class="kn-h">${title}</div>${body}</div>`;

/* ---------- 階級 ---------- */
const PRO = [ // [名前, ポンド上限, kg上限, Zuffa対象]
  ["ミニマム級",105,47.61],["ライトフライ級",108,48.97],["フライ級",112,50.80],["スーパーフライ級",115,52.16],
  ["バンタム級",118,53.52,1],["スーパーバンタム級",122,55.34],["フェザー級",126,57.15,1],["スーパーフェザー級",130,58.97],
  ["ライト級",135,61.23,1],["スーパーライト級",140,63.50],["ウェルター級",147,66.68,1],["スーパーウェルター級",154,69.85],
  ["ミドル級",160,72.57,1],["スーパーミドル級",168,76.20],["ライトヘビー級",175,79.38,1],["クルーザー級",200,90.7,1],
  ["ヘビー級",null,null,1]
];
const AMA = [["フライ級",47,50,0],["バンタム級",50,55,1],["ライト級",55,60,1],["ウェルター級",60,65,1],["ライトミドル級",65,70,1],["ミドル級",70,75,0],["ライトヘビー級",75,80,1],["クルーザー級",80,85,0],["ヘビー級",85,90,1],["スーパーヘビー級",90,null,1]];
function viewClass(){
  const max = 100;
  const bars = PRO.map(([n,lb,kg,z],i)=>{
    const w = kg ? Math.max(8, (kg-44)/(max-44)*100) : 100;
    return `<div class="kn-bar"><div class="kn-bar-n">${i+1}. ${n}${z?`<span class="kn-z" title="Zuffa Boxingの王座がある階級">Z</span>`:""}</div>
      <div class="kn-bar-t"><div class="kn-bar-f ${kg?"":"open"}" style="width:${w}%"></div></div>
      <div class="kn-bar-lb"><b>${kg?`${kg}kg`:"上限なし"}</b>${lb?`${lb}lb`:"200lb超"}</div></div>`;
  }).join("");
  const ama = AMA.map(([n,lo,hi,la])=>`<tr><td><b>${n}</b>${la?`<span class="kn-la">五輪</span>`:""}</td><td>${hi?`${lo}kg超〜${hi}kg`:`${lo}kg超`}</td></tr>`).join("");
  return `
  <p class="kn-lead">ボクシングは<b>体重で階級が分かれていて</b>、同じくらいの体重の選手どうしで戦います。試合の前日に計量があり、決められた体重以下でないと試合に出られません。</p>
  ${card("🥊 プロ男子の階級（17階級）", `
    <p class="kn-p">プロは<b>ポンド（lb）</b>で決まっていて、1ポンド＝約0.45kgです。下の数字は「その階級の上限」です。たとえばバンタム級なら、スーパーフライ級の上限（52.16kg）を超えて、53.52kgまでの選手です。</p>
    <div class="kn-bars">${bars}</div>
    <div class="kn-note">💡 ふだんの体重より軽い階級で戦う選手が多いので、試合前は<b>減量</b>をします。無理な減量は体に危険なので、トレーナーと相談して計画的に。</div>
    <div class="kn-note">➕ <b>ブリッジャー級</b>：クルーザー級とヘビー級の間（200lb超〜224lb＝約101.6kgまで）。WBCが作った階級で、WBAでは「スーパークルーザー級」と呼びます。このためヘビー級の下限は、IBF・WBOが200lb超、WBA・WBCが224lb超と団体で違います。</div>
    <div class="kn-note"><span class="kn-z">Z</span> の付いた8階級は、新しい団体 <b>Zuffa Boxing</b> が王座を置いている階級です（くわしくは「団体」タブ）。</div>
  `)}
  ${card("🥋 アマチュア男子の階級（10階級）", `
    <p class="kn-p">アマチュアは<b>kg</b>で決まっています。日本ボクシング連盟は、加盟している国際団体 <b>World Boxing</b> に合わせて、2025年度から下の10階級になりました（全日本選手権などで使用）。</p>
    <table class="kn-tbl"><tr><th>階級</th><th>体重</th></tr>${ama}</table>
    <div class="kn-note">🏅 <span class="kn-la">五輪</span> は2028年ロサンゼルス五輪で行われる7階級（55・60・65・70・80・90・90kg超）。</div>
    <div class="kn-note">📏 プロとアマでは、同じ名前でも体重がちがいます（例：ミドル級はプロ72.57kgまで、アマ75kgまで）。</div>
  `)}
  ${src(["bm","jabf","wbLA","bcLA","z247"])}`;
}

/* ---------- ルール ---------- */
const svgRing = `<svg viewBox="0 0 320 270" class="kn-svg" role="img" aria-label="リングとコーナーの図">
  <rect x="40" y="20" width="240" height="210" rx="6" fill="#f5efe4" stroke="#1b1915" stroke-width="3"/>
  <rect x="48" y="28" width="224" height="194" rx="4" fill="none" stroke="#1b1915" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="40" cy="20" r="13" fill="#d22d2d"/><text x="40" y="24" text-anchor="middle" font-size="11" fill="#fff" font-weight="800">赤</text>
  <circle cx="280" cy="230" r="13" fill="#2a6fdb"/><text x="280" y="234" text-anchor="middle" font-size="11" fill="#fff" font-weight="800">青</text>
  <circle cx="280" cy="20" r="13" fill="#fff" stroke="#1b1915" stroke-width="2"/><circle cx="40" cy="230" r="13" fill="#fff" stroke="#1b1915" stroke-width="2"/>
  <text x="260" y="46" text-anchor="end" font-size="10.5" fill="#555">ニュートラル</text><text x="60" y="210" font-size="10.5" fill="#555">ニュートラル</text>
  <text x="70" y="52" font-size="11" fill="#d22d2d" font-weight="800">赤コーナー</text><text x="250" y="206" text-anchor="end" font-size="11" fill="#2a6fdb" font-weight="800">青コーナー</text>
  <g transform="translate(160 125)"><circle r="12" fill="#1b1915"/><text y="4" text-anchor="middle" font-size="10" fill="#fff" font-weight="800">R</text></g>
  <text x="160" y="152" text-anchor="middle" font-size="10.5" fill="#555">レフェリー</text>
  <text x="160" y="258" text-anchor="middle" font-size="10" fill="#555">リングの外に ジャッジ3人・タイムキーパー・ドクター</text>
</svg>`;
const svgLicense = `<svg viewBox="0 0 320 150" class="kn-svg" role="img" aria-label="ライセンスの上がり方">
  <rect x="10" y="95" width="90" height="45" rx="8" fill="#e9e5de"/><text x="55" y="116" text-anchor="middle" font-size="18" font-weight="900">C級</text><text x="55" y="133" text-anchor="middle" font-size="11">4回戦</text>
  <rect x="115" y="60" width="90" height="80" rx="8" fill="#cfc8bb"/><text x="160" y="96" text-anchor="middle" font-size="18" font-weight="900">B級</text><text x="160" y="113" text-anchor="middle" font-size="11">6回戦</text>
  <rect x="220" y="20" width="90" height="120" rx="8" fill="#1b1915"/><text x="265" y="70" text-anchor="middle" font-size="18" font-weight="900" fill="#fff">A級</text><text x="265" y="87" text-anchor="middle" font-size="11" fill="#fff">8回戦以上</text><text x="265" y="102" text-anchor="middle" font-size="10" fill="#d9d3c8">(世界戦は12回戦)</text>
  <path d="M70 88 Q95 50 120 55" fill="none" stroke="#d22d2d" stroke-width="2.5" marker-end="url(#ka)"/><text x="78" y="56" font-size="11" fill="#d22d2d" font-weight="800">4勝で</text>
  <path d="M175 52 Q200 14 225 18" fill="none" stroke="#d22d2d" stroke-width="2.5" marker-end="url(#ka)"/><text x="180" y="20" font-size="11" fill="#d22d2d" font-weight="800">2勝で</text>
  <defs><marker id="ka" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#d22d2d"/></marker></defs>
</svg>`;
const svgScore = `<svg viewBox="0 0 320 140" class="kn-svg" role="img" aria-label="10点法の採点例">
  <rect x="5" y="5" width="310" height="130" rx="10" fill="#fff" stroke="#ddd"/>
  <text x="20" y="28" font-size="12" font-weight="800">採点の例（ジャッジ1人分）</text>
  <text x="120" y="50" font-size="11" fill="#d22d2d" font-weight="800" text-anchor="middle">赤</text><text x="200" y="50" font-size="11" fill="#2a6fdb" font-weight="800" text-anchor="middle">青</text>
  <text x="20" y="70" font-size="12">赤が優勢</text><text x="120" y="70" font-size="14" font-weight="900" text-anchor="middle">10</text><text x="200" y="70" font-size="14" font-weight="900" text-anchor="middle">9</text>
  <text x="20" y="90" font-size="12">青がダウン1回</text><text x="120" y="90" font-size="14" font-weight="900" text-anchor="middle">10</text><text x="200" y="90" font-size="14" font-weight="900" text-anchor="middle">8</text>
  <text x="20" y="108" font-size="12">互角</text><text x="120" y="108" font-size="14" font-weight="900" text-anchor="middle">10</text><text x="200" y="108" font-size="14" font-weight="900" text-anchor="middle">10</text>
  <text x="20" y="127" font-size="10.5" fill="#555">優勢な方に10点、相手は9点以下（ダウンがあるとさらに差がつく）</text>
</svg>`;
function viewRules(){
  return `
  ${card("🪪 プロのライセンス", `${svgLicense}
    <ul class="kn-ul">
      <li><b>C級</b>：プロテストに合格すると、まずはC級（4回戦）から。</li>
      <li><b>B級</b>：C級で4勝すると上がれます（引き分けは0.5勝）。6回戦まで。</li>
      <li><b>A級</b>：B級で2勝すると上がれます。8回戦以上・タイトルマッチも。</li>
      <li><b>プロテスト</b>：満16歳〜34歳の男女が受けられます（試合に出られるのは17歳から）。日本プロボクシング協会に入っているジムに所属していることが必要です。</li>
      <li><b>年齢の上限</b>：以前は37歳で自動的にライセンスがなくなりましたが、<b>2023年7月にこの決まりはなくなりました</b>。健康診断などの安全基準を満たせば続けられます。</li>
      <li><b>視力</b>：裸眼で左右とも0.3以上（新人は0.6以上）とされています。</li>
      <li>ほかのプロスポーツのライセンスを持っている人は、プロボクサーのライセンスを受けられません。</li>
    </ul>`)}
  ${card("🔔 試合のきほん", `${svgRing}
    <ul class="kn-ul">
      <li><b>ラウンド</b>：1ラウンド3分。ラウンドの間に1分の<b>インターバル</b>（休憩）。</li>
      <li><b>セコンド</b>：コーナーに付く3人以内のスタッフ。インターバル中にリングに入れるのは1人だけ。タオルを投げ入れると「棄権」の合図になります。</li>
      <li><b>ニュートラルコーナー</b>：赤・青以外の2つの角。相手がダウンしてカウント中は、ここで待ちます。</li>
      <li><b>タイトル戦のラウンド数</b>：世界戦は12回戦。日本国内で行うOPBF（東洋太平洋）・WBOアジアパシフィック戦は、2025年8月から安全のため<b>12回→10回戦</b>になりました。</li>
    </ul>`)}
  ${card("🏁 勝ち負けの決まり方", `
    <div class="kn-grid3">
      <div class="kn-tile"><b>KO</b><span>ダウンして10カウントまでに立てない、または続けられないとレフェリーが判断</span></div>
      <div class="kn-tile"><b>TKO</b><span>ダウンしていなくても一方的に打たれている、ケガでドクターストップ、セコンドがタオルを投げた など</span></div>
      <div class="kn-tile"><b>判定</b><span>最終ラウンドまで決着がつかないとき、ジャッジ3人の採点で決める</span></div>
    </div>
    ${svgScore}
    <ul class="kn-ul">
      <li><b>10点法</b>：各ラウンドで優勢な方に10点、もう一方に9点以下。ダウンがあると点差が開きます。</li>
      <li><b>判定勝ち</b>：3人のうち2人以上が優勢とした方の勝ち。2人の支持を得られなければ<b>引き分け</b>。タイトル戦で引き分けなら王者がそのまま王座を守ります。</li>
      <li><b>ダウン</b>：足の裏以外がマットに着くこと。押されたりすべったりしたときは「スリップ」でダウンではありません。</li>
      <li><b>エイトカウント</b>：プロではすぐ立っても、レフェリーは8までは数えます。</li>
    </ul>`)}
  ${card("⚖️ 計量・グローブ・試合の間隔", `
    <ul class="kn-ul">
      <li><b>計量</b>：試合の前日。体重がオーバーしていても、<b>3%未満なら2時間の猶予</b>があり、もう一度量れます。<b>3%以上オーバーしたら、その場で計量失格・試合中止</b>です（例：バンタム級53.5kgなら約1.6kgオーバーで即失格）。</li>
      <li><b>グローブ</b>：ミニマム級〜スーパーライト級は8オンス（227g）、ウェルター級〜ヘビー級は10オンス（283.5g）。検査ずみのものを使い、タイトルマッチでは新品を使います。</li>
      <li><b>試合の間隔</b>：試合から2週間たたないと次の試合に出られません。KO・TKOで負けたときは原則90日。4連敗、または3回続けてKO・TKO負けしたときは120日あけます。</li>
      <li><b>ヘッドギア</b>：スパーリングとアマチュアの試合でつけます。<b>マウスピース</b>は必ずつけます。</li>
    </ul>`)}
  ${src(["bm","spaia","num","nkAge","jbcW","bnRule","ring10"])}`;
}

/* ---------- 技・用語 ---------- */
/* ---- 技のイラスト：横から見た2人（黒＝自分、グレー＝相手） ---- */
let _mk = 0;
const ME = {body:"#1b1915", skin:"#f3d9c0", lead:"#d22d2d", rear:"#2a6fdb"};
const OP = {body:"#a39d92", skin:"#e6dccd", lead:"#c9c3b8", rear:"#c9c3b8"};
const ln = (pts, c, w, extra="") => `<polyline points="${pts.map(p=>p.join(",")).join(" ")}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const gl = (x,y,c,r=7.5,extra="") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#1b1915" stroke-width="1.6" ${extra}/>`;
/* x=腰の位置、dir=1 右向き / -1 左向き。lead/rear=[ひじx,ひじy,拳x,拳y]（画面の座標） */
function boxer(o){
  // 横から見た図。右向き(dir=1)は体の右側がこちら側 → オーソドックスの前の手（左・赤）と前足は体の奥に描く
  const d = o.dir||1, c = o.col||ME, cr = o.crouch||0, le = o.lean||0, x = o.x;
  const far = c===ME ? "#5a554e" : "#c4beb3";
  const hip = [x, 92+cr*0.8], sh = [x+le*d, 52+cr], hd = [x+(le+5)*d, 37+cr];
  const lead = o.lead || [sh[0]+12*d, sh[1]+16, sh[0]+22*d, sh[1]-6];
  const rear = o.rear || [sh[0]-2*d, sh[1]+18, sh[0]+12*d, sh[1]-10];
  const g = o.ghost ? `opacity=".22"` : "";
  const near = d===1 ? "rear" : "lead";
  const arm = (k, col) => { const a = k==="lead" ? lead : rear; return ln([[sh[0],sh[1]+3],[a[0],a[1]],[a[2],a[3]]], col, 5) + gl(a[2],a[3], k==="lead" ? c.lead : c.rear); };
  const legF = col => ln([hip,[x+14*d,110+cr*0.4],[x+22*d,128]], col, 6);   // 前足（左足）
  const legR = col => ln([hip,[x-10*d,111+cr*0.4],[x-20*d,128]], col, 6);   // 後ろ足（右足）
  const farArm = near==="rear" ? arm("lead", far) : arm("rear", far);
  const nearArm = near==="rear" ? arm("rear", c.body) : arm("lead", c.body);
  const legs = d===1 ? legF(far)+legR(c.body) : legR(far)+legF(c.body);
  return `<g ${g}>${farArm}${legs}${ln([hip,sh], c.body, 11)}
    <circle cx="${hd[0]}" cy="${hd[1]}" r="11" fill="${c.skin}" stroke="#1b1915" stroke-width="2"/>${nearArm}</g>`;
}
const arw = (path, c="#d22d2d", dash=false) => { const id = "km"+(++_mk);
  return `<defs><marker id="${id}" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="4.5" markerHeight="4.5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker></defs><path d="${path}" fill="none" stroke="${c}" stroke-width="3.2" stroke-linecap="round" ${dash?'stroke-dasharray="6 5"':""} marker-end="url(#${id})"/>`; };
const tag = (x,y,t,c="#1b1915",a="middle") => `<text x="${x}" y="${y}" text-anchor="${a}" font-size="10.5" font-weight="800" fill="${c}">${t}</text>`;
const boom = (x,y) => `<path d="M${x} ${y-9}L${x+3} ${y-3}L${x+9} ${y-4}L${x+5} ${y+1}L${x+8} ${y+7}L${x+1} ${y+4}L${x-3} ${y+9}L${x-3} ${y+3}L${x-9} ${y+2}L${x-4} ${y-2}Z" fill="#ffd23f" stroke="#d22d2d" stroke-width="1.2"/>`;
const floor = `<line x1="6" y1="129" x2="194" y2="129" stroke="#d9d3c8" stroke-width="2"/>`;
const scene = (inner) => `<svg viewBox="0 0 200 140" class="kn-ico">${floor}${inner}</svg>`;
const mv = (name, svg, desc, sub="") => `<div class="kn-move">${svg}<b>${name}</b>${sub?`<em>${sub}</em>`:""}<span>${desc}</span></div>`;
/* 正面から見た人（ウィービング・スリッピング用） */
function front(cx, hx, hy, c=ME, ghost=false){
  return `<g ${ghost?'opacity=".22"':""}>${ln([[cx-22,62],[cx+22,62]], c.body, 9)}${ln([[cx,62],[cx,96]], c.body, 13)}
    ${ln([[cx-8,96],[cx-14,128]], c.body, 6)}${ln([[cx+8,96],[cx+14,128]], c.body, 6)}
    ${ln([[cx-22,63],[hx-17,hy+26],[hx-12,hy+8]], c.body, 5)}${ln([[cx+22,63],[hx+17,hy+26],[hx+12,hy+8]], c.body, 5)}
    <circle cx="${hx}" cy="${hy}" r="12" fill="${c.skin}" stroke="#1b1915" stroke-width="2"/>${gl(hx-12,hy+8,c.rear)}${gl(hx+12,hy+4,c.lead)}</g>`;
}
function viewTerms(){
  const opG = {x:150, dir:-1, col:OP};           // 相手（ガード）
  const punches = [
    mv("ジャブ", scene(boxer(opG) + boxer({x:52, lead:[60,68,72,48], ghost:true}) +
        boxer({x:52, lead:[92,47,128,42]}) + arw("M80 28 L126 28") + tag(100,22,"まっすぐ速く","#d22d2d") + boom(134,40) + tag(52,140,"自分") + tag(150,140,"相手","#8a847a")),
      "前の手（オーソドックスなら左）で、まっすぐ速く打つ。距離を測る・連打の始まりになる基本のパンチ", "前の手"),
    mv("ストレート", scene(boxer(opG) + boxer({x:52, lean:6, rear:[90,46,128,42], lead:[62,66,66,48]}) +
        arw("M78 28 L124 28","#2a6fdb") + tag(100,22,"腰と肩をひねる","#2a6fdb") + boom(134,40) + tag(52,140,"自分") + tag(150,140,"相手","#8a847a")),
      "後ろの手（オーソドックスなら右）で、体のひねりを使ってまっすぐ打ち抜く。威力が大きい", "後ろの手"),
    mv("フック", `<svg viewBox="0 0 200 140" class="kn-ico">
        <text x="196" y="13" text-anchor="end" font-size="10" fill="#8a847a">▼ 上から見た図</text>
        <ellipse cx="100" cy="30" rx="26" ry="10" fill="${OP.body}"/><circle cx="100" cy="30" r="11" fill="${OP.skin}" stroke="#1b1915" stroke-width="2"/>
        <ellipse cx="104" cy="108" rx="28" ry="11" fill="${ME.body}"/>
        ${ln([[128,104],[124,88],[112,80]], ME.body, 5)}${gl(112,80,ME.rear)}
        ${ln([[78,104],[84,90],[94,84]], ME.body, 5, 'opacity=".22"')}${gl(94,84,ME.lead,7.5,'opacity=".22"')}
        ${ln([[78,104],[50,72],[86,36]], ME.body, 5)}${gl(86,36,ME.lead)}
        <circle cx="104" cy="108" r="11" fill="${ME.skin}" stroke="#1b1915" stroke-width="2"/>
        ${arw("M40 112 Q22 70 76 40")}${boom(88,30)}
        ${tag(150,62,"左のひじを","#d22d2d")}${tag(150,75,"曲げて横から","#d22d2d")}
        ${tag(104,134,"自分（左手でフック）")}${tag(140,22,"相手","#8a847a","start")}</svg>`,
      "ひじを90度くらいに曲げたまま、横から弧をえがいて打つ。相手の目の外から来るので見えにくい", "横から弧をえがく"),
    mv("アッパー", scene(boxer({x:120, dir:-1, col:OP}) + boxer({x:52, crouch:8, lean:4, rear:[84,98,104,60], lead:[64,72,70,56]}) +
        arw("M78 116 Q104 108 106 72","#2a6fdb") + boom(110,52) + tag(70,30,"下から上へ","#2a6fdb") + tag(52,140,"自分") + tag(120,140,"相手","#8a847a")),
      "ひざのバネを使って、下から上へ突き上げる。近い距離で相手のアゴをねらう", "下から突き上げる"),
    mv("ボディ", scene(boxer({x:140, dir:-1, col:OP}) + boxer({x:54, crouch:12, lean:6, lead:[90,80,120,78]}) +
        arw("M78 98 L116 96") + boom(126,78) + tag(96,112,"お腹をねらう","#d22d2d") + tag(54,140,"自分") + tag(140,140,"相手","#8a847a")),
      "体を少し沈めて、お腹（わき腹・みぞおち）をねらう。続けると相手のスタミナを奪える", "お腹をねらう"),
  ].join("");
  const opJab = (gx, gy) => boxer({x:150, dir:-1, col:OP, lead:[(150+gx)/2+4, gy+6, gx, gy]});
  const defs = [
    mv("ダッキング", scene(opJab(74,40) + boxer({x:58, ghost:true}) + boxer({x:58, crouch:24, lean:8}) +
        arw("M128 28 L70 28","#8a847a",true) + arw("M40 40 L40 62","#d22d2d") + tag(98,22,"パンチが頭の上を通る","#8a847a") + tag(58,140,"自分") + tag(150,140,"相手","#8a847a")),
      "ひざを曲げて頭を下げ、顔へのパンチを下にくぐってよける", "しゃがんでくぐる"),
    mv("スウェー", scene(opJab(80,40) + boxer({x:58, ghost:true}) + boxer({x:56, lean:-16}) +
        arw("M66 22 L44 22","#d22d2d") + tag(98,16,"上半身を後ろへ","#d22d2d") + tag(58,140,"自分") + tag(150,140,"相手","#8a847a")),
      "上半身を後ろに反らして、パンチを届かせない", "後ろに反らす"),
    mv("ウィービング", `<svg viewBox="0 0 200 140" class="kn-ico">${floor}
        <text x="196" y="13" text-anchor="end" font-size="10" fill="#8a847a">▼ 正面から見た図</text>
        ${front(100,72,40,ME,true)}${front(100,128,40,ME,true)}${front(100,100,62)}
        ${arw("M70 26 Q100 92 132 26","#d22d2d")}${arw("M196 40 L150 40","#8a847a",true)}
        ${tag(100,140,"自分")}${tag(176,32,"パンチ","#8a847a")}</svg>`,
      "頭をU字（ひざを使って下→横）に動かしてパンチをかわし、そのまま相手に近づく", "U字に動く"),
    mv("ブロッキング", scene(opJab(86,40) + boxer({x:58, lead:[74,62,78,40], rear:[66,64,70,32]}) + boom(84,38) +
        tag(98,22,"腕とグローブで受ける","#d22d2d") + tag(58,140,"自分") + tag(150,140,"相手","#8a847a")),
      "グローブと腕を顔の前でかためて、パンチを受け止める", "受け止める"),
    mv("パーリング", scene(boxer({x:150, dir:-1, col:OP, lead:[118,50,88,58]}) + boxer({x:58, rear:[76,60,86,48]}) +
        arw("M96 46 Q104 70 92 84","#2a6fdb") + tag(120,96,"払いのける","#d22d2d") + tag(58,140,"自分") + tag(150,140,"相手","#8a847a")),
      "向かってきたパンチを、グローブで軽くはじいて方向をそらす", "はじいてそらす"),
    mv("スリッピング", `<svg viewBox="0 0 200 140" class="kn-ico">${floor}
        <text x="196" y="13" text-anchor="end" font-size="10" fill="#8a847a">▼ 正面から見た図</text>
        <circle cx="96" cy="40" r="12" fill="none" stroke="#8a847a" stroke-width="2" stroke-dasharray="4 3"/>
        ${front(96,76,42)}${gl(112,40,"#c9c3b8",9)}${arw("M190 40 L126 40","#8a847a",true)}${arw("M90 24 L70 24","#d22d2d")}
        ${tag(160,32,"パンチ","#8a847a")}${tag(96,140,"自分")}</svg>`,
      "頭を小さく横にずらして、まっすぐのパンチを顔の横に通す", "頭を横にずらす"),
  ].join("");
  const fouls = `<svg viewBox="0 0 320 215" class="kn-svg" role="img" aria-label="反則の場所">
    <g transform="translate(55 10)"><circle cx="45" cy="22" r="18" fill="#f3d9c0" stroke="#1b1915" stroke-width="2"/>
      <rect x="22" y="44" width="46" height="70" rx="12" fill="#e9e5de" stroke="#1b1915" stroke-width="2"/>
      <rect x="20" y="108" width="50" height="10" fill="#1b1915"/><rect x="22" y="118" width="46" height="60" fill="#d22d2d" opacity=".25"/>
      <text x="45" y="196" text-anchor="middle" font-size="12" font-weight="800">前から</text>
      <text x="80" y="116" font-size="10.5" fill="#d22d2d" font-weight="800">ベルトライン</text><text x="80" y="150" font-size="10.5" fill="#d22d2d" font-weight="800">ここから下は×</text><text x="80" y="163" font-size="10.5" fill="#d22d2d">（ローブロー）</text></g>
    <g transform="translate(205 10)"><circle cx="45" cy="22" r="18" fill="#f3d9c0" stroke="#1b1915" stroke-width="2"/><path d="M27 22 A18 18 0 0 0 63 22 Z" fill="#d22d2d" opacity=".45" transform="rotate(180 45 22)"/>
      <rect x="22" y="44" width="46" height="70" rx="12" fill="#e9e5de" stroke="#1b1915" stroke-width="2"/><rect x="26" y="74" width="16" height="22" rx="5" fill="#d22d2d" opacity=".45"/><rect x="48" y="74" width="16" height="22" rx="5" fill="#d22d2d" opacity=".45"/>
      <rect x="20" y="108" width="50" height="10" fill="#1b1915"/>
      <text x="45" y="196" text-anchor="middle" font-size="12" font-weight="800">後ろから</text>
      <text x="70" y="10" font-size="10.5" fill="#d22d2d" font-weight="800">後頭部×</text><text x="70" y="70" font-size="10.5" fill="#d22d2d" font-weight="800">腎臓×</text></g>
  </svg>`;
  const stance = `<svg viewBox="0 0 300 120" class="kn-svg" role="img" aria-label="オーソドックスとサウスポーの足の位置">
    ${["オーソドックス","サウスポー"].map((t,i)=>{ const ox = i*150; const fx = i ? 95 : 45, bx = i ? 45 : 95;
      return `<g transform="translate(${ox} 0)"><text x="70" y="16" text-anchor="middle" font-size="12" font-weight="800">${t}</text>
        <ellipse cx="${fx}" cy="45" rx="12" ry="22" fill="${i?"#2a6fdb":"#d22d2d"}" opacity=".85"/><text x="${fx}" y="80" text-anchor="middle" font-size="10.5">${i?"右足が前":"左足が前"}</text>
        <ellipse cx="${bx}" cy="88" rx="12" ry="22" fill="#cfc8bb"/><text x="70" y="118" text-anchor="middle" font-size="10" fill="#555">↑ 相手</text></g>`; }).join("")}
  </svg>`;
  const T = (k,v) => `<div class="kn-term"><b>${k}</b><span>${v}</span></div>`;
  return `
  ${card("👊 攻撃（パンチ）", `<div class="kn-legend"><span><i style="background:#1b1915"></i>自分</span><span><i style="background:#a39d92"></i>相手</span><span><i style="background:#d22d2d;border-radius:50%"></i>前の手</span><span><i style="background:#2a6fdb;border-radius:50%"></i>後ろの手</span><span>※オーソドックス（右利き）の場合</span></div><div class="kn-moves">${punches}</div>
    ${T("ワン・ツー","ジャブ→ストレートの連打。いちばん基本のコンビネーション")}
    ${T("コンビネーション","パンチを組み合わせて続けて打つこと（例：ジャブ→ストレート→フック）")}
    ${T("カウンター","相手のパンチをかわすのと同時に打ち返す。前に出てくる相手に効く高度な技")}
    ${T("クロスカウンター","相手のジャブにかぶせるように、腕を交差させて打ち返す")}
    ${T("フォロースルー","当たった瞬間に力をゆるめず、目標の奥まで打ち抜くこと")}`)}
  ${card("🛡️ 防御", `<div class="kn-legend"><span><i style="background:#1b1915"></i>自分</span><span><i style="background:#a39d92"></i>相手のパンチ</span><span><i style="opacity:.3;background:#1b1915"></i>動く前</span></div><div class="kn-moves">${defs}</div>
    ${T("フットワーク","足さばきで距離をとったり詰めたりする。サイドステップ・ステップイン・ステップバックなど")}
    ${T("クリンチ","体を密着させて攻防を止めること。相手を抱え込むと「ホールディング」の反則")}
    ${T("ヒット・アンド・アウェイ","打ったらすぐ下がる、をくり返して打たれずに当てる戦い方")}
    ${T("フェイント","打つふり・出るふりで相手をだます駆け引き")}`)}
  ${card("🚫 反則", `${fouls}
    ${T("ローブロー","ベルトライン（トランクスの線）より下を打つ")}
    ${T("ラビットパンチ","後頭部を打つ")}
    ${T("キドニーブロー","背中（腎臓のあたり）をわざと打つ")}
    ${T("バッティング","頭・ひじ・肩で攻撃する")}
    ${T("オープンブロー","グローブの手のひら側で打つ（ケガのもと）")}
    ${T("サミング","グローブの親指で目を突く")}
    ${T("その他","手の甲で打つ（バックハンド）、回転した勢いで打つ（ピボットブロー）、上から振り下ろす（チョップ）")}`)}
  ${card("🧍 構えとスタイル", `${stance}
    ${T("オーソドックス","左足を前にした構え（ふつうは右利き）")}
    ${T("サウスポー","右足を前にした構え（ふつうは左利き）。数が少ないので相手はやりにくい")}
    ${T("スイッチ","試合中に構えを入れかえること")}
    ${T("アウトボクサー","距離をとって戦うタイプ")}
    ${T("インファイター","近い距離で戦うタイプ")}
    ${T("ボクサーファイター","どちらもできるタイプ")}
    ${T("リーチ","腕を伸ばしたときの長さ。長いほど遠くから届く")}`)}
  ${card("📖 よく聞く言葉", `
    ${T("スパーリング","防具をつけて実戦のように打ち合う練習")}
    ${T("マスボクシング","実際には強く当てない、寸止めのスパーリング。技術やタイミングの確認に")}
    ${T("カットマン","インターバルで傷の血を止める係")}
    ${T("ブレーク","からみ合った2人をレフェリーが分けること")}
    ${T("ボックス","レフェリーの「打ち合って」の合図")}
    ${T("グロッキー","ダメージや疲れでふらふらの状態")}
    ${T("暫定王座","王者が長く試合できないときに、上位どうしで争う仮の王座")}
    ${T("メインイベント","その日の最後に行われる、いちばんの試合")}
    ${T("マッチメーカー","対戦カードを組む人")}
    ${T("タイムキーパー","3分・1分の時間を計り、ダウンのカウントをレフェリーに示す人")}`)}
  ${src(["bm"])}`;
}

/* ---------- 団体 ---------- */
const ORG = (abbr, ja, color, rows, note) => `<div class="kn-org"><div class="kn-org-b" style="background:${color}">${abbr}</div><div class="kn-org-x"><b>${ja}</b>
  <div class="kn-org-r">${rows.map(([k,v])=>`<span><i>${k}</i>${v}</span>`).join("")}</div>${note?`<p>${note}</p>`:""}</div></div>`;
const svgPyramid = `<svg viewBox="0 0 320 210" class="kn-svg" role="img" aria-label="王座のピラミッド">
  <polygon points="160,10 205,60 115,60" fill="#d4a017"/><text x="160" y="50" text-anchor="middle" font-size="11" font-weight="900">統一王者</text>
  <polygon points="115,64 205,64 245,110 75,110" fill="#1b1915"/><text x="160" y="92" text-anchor="middle" font-size="12" font-weight="900" fill="#fff">世界王者（4団体）</text>
  <polygon points="75,114 245,114 285,160 35,160" fill="#6b6459"/><text x="160" y="142" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">地域王者（OPBF・WBO-AP）</text>
  <polygon points="35,164 285,164 315,205 5,205" fill="#cfc8bb"/><text x="160" y="190" text-anchor="middle" font-size="12" font-weight="800">日本王者（JBC）・日本ランキング</text>
</svg>`;
function viewOrgs(){
  return `
  <p class="kn-lead">プロボクシングには、サッカーのFIFAのような「ひとつの世界団体」がありません。<b>いくつもの団体がそれぞれ世界王者を認定</b>しているので、同じ階級に世界王者が何人もいることがあります。</p>
  ${card("🗻 王座の階段（日本の選手の場合）", `${svgPyramid}
    <p class="kn-p">日本ランキング → 日本王者 → 地域王座 → 世界ランキング入り → 世界挑戦、と上がっていくのが基本の道です。地域王座をとると世界ランキングに入りやすくなります。</p>`)}
  ${card("🌍 世界の主要4団体", `
    ${ORG("WBA","世界ボクシング協会","#8a6d1c",[["設立","1921年（NBAとして）/ 1962年にWBAへ"],["本部","パナマ"]],"いちばん歴史が古い団体。「スーパー王者」と「レギュラー王者」を同時に認めることがあります。")}
    ${ORG("WBC","世界ボクシング評議会","#1f7a4d",[["設立","1963年"],["本部","メキシコシティ"]],"緑のベルトで有名。世界戦を15回から12回に短くしたのもWBCが最初（1983年）。ブリッジャー級を作った団体です。")}
    ${ORG("IBF","国際ボクシング連盟","#b3261e",[["設立","1983年"],["本部","アメリカ・ニュージャージー州"]],"ランキングや指名挑戦のルールが厳しいことで知られます。")}
    ${ORG("WBO","世界ボクシング機構","#1d3f8f",[["設立","1988年"],["本部","プエルトリコ・サンフアン"]],"いちばん新しい主要団体。日本では2013年にIBFとともに公認されました。")}
    <div class="kn-note">🏆 <b>4団体統一</b>：同じ階級で4つの王座すべてを持つこと。いちばん難しく、価値の高い称号です。</div>`)}
  ${card("🗾 日本とアジアの団体", `
    ${ORG("JBC","日本ボクシングコミッション","#1b1915",[["設立","1952年"],["役割","日本のプロを統括"]],"プロテスト、ライセンス、試合のルール、日本タイトル・日本ランキングを管理。WBA・WBC・IBF・WBO・OPBFに加盟しています。")}
    ${ORG("OPBF","東洋太平洋ボクシング連盟","#6b6459",[["地域","アジア・オセアニア"],["つながり","WBCの地域団体"]],"日本・韓国・フィリピン・オーストラリアなどが加盟する地域王座。")}
    ${ORG("WBO-AP","WBOアジアパシフィック","#3b5aa8",[["公認","JBCが2017年に公認"],["つながり","WBOの地域王座"]],"王座をとるとWBO世界ランキングに入りやすくなります。")}
    <div class="kn-note">🔟 2025年8月から、日本で行うOPBF・WBOアジアパシフィックのタイトル戦は12回戦→10回戦になりました。</div>`)}
  ${card("🆕 Zuffa Boxing（ズッファ・ボクシング）", `
    ${ORG("ZUFFA","ズッファ・ボクシング","#000",[["誕生","2025年（本格スタートは2026年1月）"],["中心人物","UFCのデイナ・ホワイト"]],"UFCの親会社TKOが、サウジアラビアのSela（トゥルキ・アルアルシク氏が後ろ盾）と組んで作った新しい団体（プロモーション）。UFCと同じやり方をボクシングに持ちこもうとしています。")}
    <ul class="kn-ul">
      <li><b>1階級に王者は1人だけ</b>。暫定王座や「スーパー王者」のようなサブの王座は作らない方針。</li>
      <li><b>8階級だけ</b>：バンタム・フェザー・ライト・ウェルター・ミドル・ライトヘビー・クルーザー・ヘビー（「階級」タブの <span class="kn-z">Z</span>）。140・154・168ポンドの選手は、上げるか下げるかが必要。</li>
      <li>ランキングは最初、<b>リングマガジン</b>のものを使い、そのあと独自に作る予定。</li>
      <li>大会は主にラスベガスのMeta APEXで月1回ほど。配信はParamount+。</li>
      <li>初代王者は2026年3月、クルーザー級のジャイ・オペタイア。この試合はIBFが認めていない試合だったため、オペタイアはIBF王座を剥奪されました。</li>
    </ul>
    <div class="kn-note">⚠️ まだ新しい団体で、4団体との関係やアメリカでの法律の議論など、これから変わる可能性があります。</div>`)}
  ${card("🥋 アマチュアの団体", `
    ${ORG("WB","World Boxing（ワールドボクシング）","#0b7a75",[["役割","アマチュアの国際団体"],["五輪","LA2028の運営を担当"]],"2025年にIOCから五輪の競技団体として暫定的に認められました。")}
    ${ORG("JABF","日本ボクシング連盟","#7a3b0b",[["役割","日本のアマチュアを統括"],["加盟","World Boxing"]],"全日本選手権や国体などを行う団体。2025年度から階級をWorld Boxingに合わせました。")}`)}
  ${src(["wba","wbc","ibf","wbo","jbc","opbf","wboap","ring10","zEspn","z247","zPara","zWiki","zIbf","wbLA","jabf"])}`;
}

const TABS = [["class","⚖️","階級"],["rules","📋","ルール"],["terms","👊","技・用語"],["orgs","🏆","団体"]];
window.MBG_KNOW = function(sub){
  sub = TABS.some(t=>t[0]===sub) ? sub : "class";
  const body = sub==="rules" ? viewRules() : sub==="terms" ? viewTerms() : sub==="orgs" ? viewOrgs() : viewClass();
  return `<h2 class="sec" style="margin-top:16px">📖 ボクシングの知識</h2>
    <div class="kn-tabs">${TABS.map(([k,e,t])=>`<button class="${k===sub?"on":""}" data-act="kn-tab" data-k="${k}"><i>${e}</i>${t}</button>`).join("")}</div>
    <div class="kn-body">${body}</div>`;
};
})();
