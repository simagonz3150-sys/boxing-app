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
const punch = (name, d, desc) => `<div class="kn-move"><svg viewBox="0 0 120 90" class="kn-ico">
  <circle cx="92" cy="30" r="14" fill="#f3d9c0" stroke="#1b1915" stroke-width="2"/><rect x="80" y="46" width="24" height="34" rx="8" fill="#e9e5de" stroke="#1b1915" stroke-width="2"/>
  ${d}</svg><b>${name}</b><span>${desc}</span></div>`;
const glove = (x,y,c="#d22d2d") => `<circle cx="${x}" cy="${y}" r="8" fill="${c}" stroke="#1b1915" stroke-width="1.5"/>`;
const arrow = (path, c="#d22d2d") => `<path d="${path}" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" marker-end="url(#ma)"/><defs><marker id="ma" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker></defs>`;
const fig = (body, cap, desc) => `<div class="kn-move"><svg viewBox="0 0 120 90" class="kn-ico">${body}</svg><b>${cap}</b><span>${desc}</span></div>`;
const person = (hx, hy, extra="") => `<line x1="60" y1="${hy+12}" x2="60" y2="62" stroke="#1b1915" stroke-width="3"/><line x1="60" y1="62" x2="48" y2="86" stroke="#1b1915" stroke-width="3"/><line x1="60" y1="62" x2="72" y2="86" stroke="#1b1915" stroke-width="3"/><circle cx="${hx}" cy="${hy}" r="11" fill="#f3d9c0" stroke="#1b1915" stroke-width="2"/>${extra}`;
function viewTerms(){
  const punches = [
    punch("ジャブ", glove(14,32)+arrow("M22 32 L72 30"), "前の手で速く打つ。距離を測る・連打の始まりになる基本のパンチ"),
    punch("ストレート", glove(14,40,"#2a6fdb")+arrow("M22 40 Q50 36 74 32","#2a6fdb"), "後ろの手で腰と肩をひねってまっすぐ。威力が大きい"),
    punch("フック", glove(40,72)+arrow("M44 64 Q40 20 74 26"), "ひじを曲げて横から弧をえがく。相手から見えにくい"),
    punch("アッパー", glove(58,84,"#2a6fdb")+arrow("M64 78 Q76 60 80 40","#2a6fdb"), "下から上へ突き上げる。近い距離でアゴやレバーをねらう"),
    punch("ボディ", glove(20,64)+arrow("M28 64 L76 62"), "お腹をねらう。続けると相手のスタミナを奪える"),
  ].join("");
  const defs = [
    fig(person(60,46,`<path d="M30 30 L90 30" stroke="#d22d2d" stroke-width="3" stroke-dasharray="5 4"/>`), "ダッキング", "ひざを曲げて頭を下げ、顔へのパンチをくぐる"),
    fig(person(74,30,`<path d="M20 26 L64 26" stroke="#d22d2d" stroke-width="3" stroke-dasharray="5 4"/>`), "スウェー", "上半身を後ろに反らしてよける"),
    fig(person(60,40,`<path d="M36 22 Q60 64 84 22" fill="none" stroke="#2a6fdb" stroke-width="3" marker-end="url(#mb)"/><defs><marker id="mb" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#2a6fdb"/></marker></defs>`), "ウィービング", "上半身をU字に揺らしてかわし、間合いをつめる"),
    fig(person(60,28,`${glove(50,30)}${glove(70,30)}`), "ブロッキング", "腕やグローブでパンチを受け止める"),
    fig(person(60,28,`${glove(78,24)}<path d="M100 14 L84 22 L104 34" fill="none" stroke="#d22d2d" stroke-width="3"/>`), "パーリング", "相手のパンチをグローブで払いのける"),
    fig(person(48,28,`<path d="M100 28 L64 28" stroke="#d22d2d" stroke-width="3" stroke-dasharray="5 4"/>`), "スリッピング", "頭を小さく横にずらして、まっすぐのパンチをかわす"),
  ].join("");
  const fouls = `<svg viewBox="0 0 300 200" class="kn-svg" role="img" aria-label="反則の場所">
    <g transform="translate(55 10)"><circle cx="45" cy="22" r="18" fill="#f3d9c0" stroke="#1b1915" stroke-width="2"/>
      <rect x="22" y="44" width="46" height="70" rx="12" fill="#e9e5de" stroke="#1b1915" stroke-width="2"/>
      <rect x="20" y="108" width="50" height="10" fill="#1b1915"/><rect x="22" y="118" width="46" height="60" fill="#d22d2d" opacity=".25"/>
      <text x="45" y="196" text-anchor="middle" font-size="12" font-weight="800">前から</text>
      <text x="80" y="116" font-size="10.5" fill="#d22d2d" font-weight="800">ベルトライン</text><text x="80" y="150" font-size="10.5" fill="#d22d2d" font-weight="800">ここから下は×</text><text x="80" y="163" font-size="10.5" fill="#d22d2d">（ローブロー）</text></g>
    <g transform="translate(175 10)"><circle cx="45" cy="22" r="18" fill="#f3d9c0" stroke="#1b1915" stroke-width="2"/><path d="M27 22 A18 18 0 0 0 63 22 Z" fill="#d22d2d" opacity=".45" transform="rotate(180 45 22)"/>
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
  ${card("👊 攻撃（パンチ）", `<div class="kn-moves">${punches}</div>
    ${T("ワン・ツー","ジャブ→ストレートの連打。いちばん基本のコンビネーション")}
    ${T("コンビネーション","パンチを組み合わせて続けて打つこと（例：ジャブ→ストレート→フック）")}
    ${T("カウンター","相手のパンチをかわすのと同時に打ち返す。前に出てくる相手に効く高度な技")}
    ${T("クロスカウンター","相手のジャブにかぶせるように、腕を交差させて打ち返す")}
    ${T("フォロースルー","当たった瞬間に力をゆるめず、目標の奥まで打ち抜くこと")}`)}
  ${card("🛡️ 防御", `<div class="kn-moves">${defs}</div>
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
