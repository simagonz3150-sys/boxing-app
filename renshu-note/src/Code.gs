/**
 * 練習ノート — プロボクサー用 練習・ボディ記録アプリ
 * Google Apps Script Webアプリ（データは同じスプレッドシートに保存）
 */

const SS_ID = '12gt-VXQM8UmElA4egGVV_lh-CdhGHlIkMpUKPfm2lEg';
const TZ = 'Asia/Tokyo';
// アプリのパスコードは「プロジェクトの設定 → スクリプト プロパティ」の APP_KEY に保存します
// （コードには書かないので、GitHubで公開しても見られません）
function appKey_() { return PropertiesService.getScriptProperties().getProperty('APP_KEY') || ''; }
function check_(key) { const k = appKey_(); if (!k || String(key) !== k) throw new Error('パスコードが違います'); }

// シート名と列（見出し）。アプリはこの見出し名で読み書きします。
const SHEETS = {
  body:     { name: '体重・体調',   weather: true,
              headers: ['ID','記録日時','日付','タイミング','体重(kg)','体脂肪率(%)','体調(1-5)','睡眠(時間)','疲労度(1-5)','安静時心拍(bpm)','気温(℃)','湿度(%)','天気','メモ'] },
  pain:     { name: '痛み・ケガ',   weather: false,
              headers: ['ID','記録日時','日付','面','部位コード','部位','種類','痛み(0-10)','状態','メモ'] },
  run:      { name: 'ロードワーク', weather: true,
              headers: ['ID','記録日時','日付','種類','距離(km)','タイム(秒)','平均心拍(bpm)','RPE(1-10)','気温(℃)','湿度(%)','メモ'] },
  strength: { name: '筋トレ',       weather: false,
              headers: ['ID','記録日時','日付','種目','部位','重量(kg)','回数','セット','RPE(1-10)','メモ'] },
  gym:      { name: 'ジムワーク',   weather: true,
              headers: ['ID','記録日時','日付','練習時間(分)','RPE(1-10)','シャドー(R)','ミット(R)','サンドバッグ(R)','スパー(R)','意識したこと','良かった点','反省点','次回の課題','気温(℃)','湿度(%)'] },
  sleep:    { name: '睡眠',         weather: true,
              headers: ['ID','記録日時','日付','就寝時刻','起床時刻','睡眠時間(分)','寝つき(分)','中途覚醒(回)','睡眠の質(1-5)','目覚め(1-5)','前日の習慣','寝室温度(℃)','寝室湿度(%)','気温(℃)','湿度(%)','メモ'] },
  food:     { name: '食事',         weather: false,
              headers: ['ID','記録日時','日付','食事区分','内容','カロリー(kcal)','たんぱく質(g)','脂質(g)','炭水化物(g)','水分(ml)','入力方法','メモ'] },
  product:  { name: '商品',         weather: false,
              headers: ['ID','記録日時','日付','バーコード','商品名','基準量','カロリー(kcal)','たんぱく質(g)','脂質(g)','炭水化物(g)','出典'] },
  cal:      { name: 'カレンダー',   weather: false,
              headers: ['ID','記録日時','日付','種類','内容'] },
  stretch:  { name: 'ストレッチ',   weather: false,
              headers: ['ID','記録日時','日付','ルーティン','時間(分)','前屈(cm)','メモ'] },
  spar:     { name: 'スパーリング', weather: false,
              headers: ['ID','記録日時','日付','相手','相手の構え','相手のタイプ','ラウンド数','内容','良かった点','課題','自己評価(1-5)','メモ'] },
};
const SETTINGS_SHEET = '設定';
const SETTING_KEYS = ['目標体重(kg)','計量日','階級','地点名','緯度','経度'];

/* ---------- Webアプリ ---------- */

function doPost(e) { return doGet(e); }  // スキャン画面から写真を受け取る

function doGet(e) {
  const key = (e && e.parameter && e.parameter.k) || '';
  if (!appKey_() || key !== appKey_()) {
    return HtmlService.createHtmlOutput('<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<div style="font-family:sans-serif;padding:40px;text-align:center">パスコードが違います。<br>入口ページから開き直してください。</div>')
      .setTitle('練習ノート');
  }
  const t = HtmlService.createTemplateFromFile('index');
  t.key = key;
  const p = (e && e.parameter) || {};
  t.bc = String(p.bc || '').replace(/\D/g, '');
  t.mode = /^(label|food)$/.test(p.mode || '') ? p.mode : '';
  t.img = t.mode ? String(p.img || '').replace(/[^A-Za-z0-9+/=]/g, '') : '';
  return t.evaluate()
    .setTitle('練習ノート')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cut')
    .addMetaTag('apple-mobile-web-app-capable', 'yes')
    .addMetaTag('mobile-web-app-capable', 'yes');
}

/** 初回に一度実行すると、シートが足りない場合に作成します（任意）。 */
function setup_() {
  Object.keys(SHEETS).forEach(k => sheet_(k));
  settingsSheet_();
}

/* ---------- 共通 ---------- */

function ss_() { return SpreadsheetApp.openById(SS_ID); }

function sheet_(key) {
  const def = SHEETS[key];
  if (!def) throw new Error('unknown type: ' + key);
  const ss = ss_();
  let sh = ss.getSheetByName(def.name);
  if (!sh) {
    sh = ss.insertSheet(def.name);
    sh.getRange(1, 1, 1, def.headers.length).setValues([def.headers])
      .setFontWeight('bold').setBackground('#12172a').setFontColor('#ffffff');
    sh.setFrozenRows(1);
  }
  return sh;
}

function settingsSheet_() {
  const ss = ss_();
  let sh = ss.getSheetByName(SETTINGS_SHEET);
  if (!sh) {
    sh = ss.insertSheet(SETTINGS_SHEET);
    sh.getRange(1, 1, 7, 2).setValues([['項目','値'],['目標体重(kg)',''],['計量日',''],['階級',''],['地点名','東京'],['緯度',35.6895],['経度',139.6917]]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function fmtDate_(v, pattern) {
  if (v instanceof Date) return Utilities.formatDate(v, TZ, pattern);
  return v === null || v === undefined ? '' : String(v);
}

function toPlain_(v, header) {
  if (v instanceof Date) {
    return header === '日付' || header === '計量日'
      ? Utilities.formatDate(v, TZ, 'yyyy-MM-dd')
      : Utilities.formatDate(v, TZ, 'yyyy-MM-dd HH:mm');
  }
  return v;
}

/* ---------- 読み込み ---------- */

/** すべての記録と設定をまとめて返す（アプリ起動時に呼ばれる） */
function getAll(key) {
  check_(key);
  const out = { settings: getSettings_() };
  out.settings.__ai = !!PropertiesService.getScriptProperties().getProperty('GEMINI_API_KEY');
  Object.keys(SHEETS).forEach(key => {
    const sh = sheet_(key);
    const last = sh.getLastRow();
    const headers = SHEETS[key].headers;
    if (last < 2) { out[key] = []; return; }
    const values = sh.getRange(2, 1, last - 1, headers.length).getValues();
    out[key] = values
      .filter(r => r[0] !== '')
      .map(r => {
        const o = {};
        headers.forEach((h, i) => o[h] = toPlain_(r[i], h));
        return o;
      });
  });
  return out;
}

function getSettings_() {
  const sh = settingsSheet_();
  const last = Math.max(sh.getLastRow(), 2);
  const vals = sh.getRange(2, 1, last - 1, 2).getValues();
  const s = {};
  vals.forEach(([k, v]) => { if (k) s[k] = toPlain_(v, k); });
  return s;
}

/* ---------- 書き込み ---------- */

/**
 * 記録を1行追加。rec は {見出し名: 値} のオブジェクト。
 * ID・記録日時は自動。日付が空なら今日。天気対象のシートは気温・湿度を自動取得。
 */
function saveRecord(k, key, rec) {
  check_(k);
  const def = SHEETS[key];
  const sh = sheet_(key);
  const now = new Date();
  rec = rec || {};
  rec['ID'] = Utilities.getUuid().slice(0, 8);
  rec['記録日時'] = now;
  if (!rec['日付']) rec['日付'] = Utilities.formatDate(now, TZ, 'yyyy-MM-dd');

  let weather = null;
  if (def.weather) {
    weather = getWeather_();
    if (weather) {
      rec['気温(℃)'] = weather.temp;
      rec['湿度(%)'] = weather.humidity;
      if (def.headers.indexOf('天気') >= 0) rec['天気'] = weather.label;
    }
  }
  const row = def.headers.map(h => {
    const v = rec[h];
    if (v === undefined || v === null) return '';
    if (h === '日付') return new Date(String(v).replace(/-/g, '/'));
    return v;
  });
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    sh.appendRow(row);
    const r = sh.getLastRow();
    sh.getRange(r, 2).setNumberFormat('yyyy/MM/dd HH:mm');
    sh.getRange(r, 3).setNumberFormat('yyyy/MM/dd');
  } finally {
    lock.releaseLock();
  }
  const saved = {};
  def.headers.forEach((h, i) => saved[h] = toPlain_(row[i], h));
  return saved;
}

/** 指定IDの行の1項目を更新（例：痛みを「回復」に） */
function updateField(k, key, id, header, value) {
  check_(k);
  const def = SHEETS[key];
  const sh = sheet_(key);
  const col = def.headers.indexOf(header) + 1;
  if (col < 1) throw new Error('列がありません: ' + header);
  const ids = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues();
  for (let i = 0; i < ids.length; i++) {
    if (String(ids[i][0]) === String(id)) {
      sh.getRange(i + 2, col).setValue(value);
      return true;
    }
  }
  return false;
}

/** 指定IDの行を削除 */
function deleteRecord(k, key, id) {
  check_(k);
  const sh = sheet_(key);
  const ids = sh.getRange(2, 1, Math.max(sh.getLastRow() - 1, 1), 1).getValues();
  for (let i = ids.length - 1; i >= 0; i--) {
    if (String(ids[i][0]) === String(id)) { sh.deleteRow(i + 2); return true; }
  }
  return false;
}

function saveSettings(k, obj) {
  check_(k);
  const sh = settingsSheet_();
  const last = Math.max(sh.getLastRow(), 2);
  const keys = sh.getRange(2, 1, last - 1, 1).getValues().map(r => r[0]);
  Object.keys(obj).forEach(k => {
    let idx = keys.indexOf(k);
    if (idx < 0) { keys.push(k); idx = keys.length - 1; sh.getRange(idx + 2, 1).setValue(k); }
    sh.getRange(idx + 2, 2).setValue(obj[k]);
  });
  CacheService.getScriptCache().remove('weather');
  return getSettings_();
}

/* ---------- 天気（Open-Meteo・APIキー不要） ---------- */

const WMO = {0:'快晴',1:'晴れ',2:'晴れ時々くもり',3:'くもり',45:'霧',48:'霧',51:'霧雨',53:'霧雨',55:'霧雨',
  61:'小雨',63:'雨',65:'大雨',66:'着氷性の雨',67:'着氷性の雨',71:'小雪',73:'雪',75:'大雪',77:'霧雪',
  80:'にわか雨',81:'にわか雨',82:'激しいにわか雨',85:'にわか雪',86:'にわか雪',95:'雷雨',96:'雷雨',99:'雷雨'};

function getWeatherApi(k) { check_(k); return getWeather_(); }

function getWeather_() {
  const cache = CacheService.getScriptCache();
  const hit = cache.get('weather');
  if (hit) return JSON.parse(hit);
  const s = getSettings_();
  const lat = Number(s['緯度']) || 35.6895;
  const lon = Number(s['経度']) || 139.6917;
  const url = 'https://api.open-meteo.com/v1/forecast?latitude=' + lat + '&longitude=' + lon +
    '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code&timezone=Asia%2FTokyo';
  try {
    const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
    if (res.getResponseCode() !== 200) return null;
    const c = JSON.parse(res.getContentText()).current;
    const w = {
      temp: c.temperature_2m,
      humidity: c.relative_humidity_2m,
      feels: c.apparent_temperature,
      code: c.weather_code,
      label: WMO[c.weather_code] || '',
      place: s['地点名'] || ''
    };
    cache.put('weather', JSON.stringify(w), 600); // 10分キャッシュ
    return w;
  } catch (e) {
    return null;
  }
}

/** 地名から緯度経度を検索（設定画面用） */
function searchPlace(k, name) {
  check_(k);
  const url = 'https://geocoding-api.open-meteo.com/v1/search?count=5&language=ja&name=' + encodeURIComponent(name);
  const res = UrlFetchApp.fetch(url, { muteHttpExceptions: true });
  if (res.getResponseCode() !== 200) return [];
  const j = JSON.parse(res.getContentText());
  return (j.results || []).map(r => ({
    name: r.name, admin: r.admin1 || '', country: r.country || '',
    lat: r.latitude, lon: r.longitude
  }));
}


/* ---------- AI（Gemini）で食事を分析 ---------- */

/** APIキーはスクリプト プロパティに保存（シートやGitHubには残らない） */
function saveApiKey(k, apiKey) {
  check_(k);
  apiKey = String(apiKey || '').trim();
  const p = PropertiesService.getScriptProperties();
  if (!apiKey) { p.deleteProperty('GEMINI_API_KEY'); return false; }
  p.setProperty('GEMINI_API_KEY', apiKey);
  return true;
}

const FOOD_PROMPT = [
  'あなたはスポーツ栄養に詳しい管理栄養士です。プロボクサーの食事記録を手伝います。',
  '入力（食事の写真、または食べたものを書いたテキスト）から、食べた料理・食品ごとに量とカロリー・PFCを推定してください。',
  'ルール:',
  '- 日本の一般的な分量と、日本食品標準成分表に近い値で推定する。',
  '- テキストにカロリーや栄養素の数値が書かれていれば、その数値をそのまま使う。',
  '- テキストに朝・昼・夜などの区分があれば meal に入れる（朝食/昼食/夕食/間食/補食 のいずれか）。なければ空文字。',
  '- 写真で量がわかりにくいときは標準的な1人前とし、comment に前提を書く。',
  '- 食べ物が写っていない・読み取れない場合は items を空にして comment に理由を書く。',
  '- 数値は整数（gは小数1桁まで可）。',
  '次のJSONだけを返す:',
  '{"items":[{"name":"料理名","amount":"量の目安","meal":"","kcal":0,"protein":0,"fat":0,"carbs":0}],"comment":"ひとことアドバイス（減量中のボクサー向け、60字以内）"}'
].join('\n');

function analyzeFood(k, req) {
  check_(k);
  const parts = [{ text: FOOD_PROMPT }];
  if (req && req.hint) parts.push({ text: '補足: ' + String(req.hint).slice(0, 300) });
  if (req && req.text) parts.push({ text: '食べたもの:\n' + String(req.text).slice(0, 4000) });
  if (req && req.image) parts.push({ inline_data: { mime_type: req.mime || 'image/jpeg', data: req.image } });
  const out = gemini_(parts);
  out.items = (out.items || []).map(it => ({
    name: String(it.name || ''), amount: String(it.amount || ''), meal: String(it.meal || ''),
    kcal: Math.round(Number(it.kcal) || 0), protein: Number(Number(it.protein || 0).toFixed(1)),
    fat: Number(Number(it.fat || 0).toFixed(1)), carbs: Number(Number(it.carbs || 0).toFixed(1))
  }));
  return out;
}

/** Gemini を呼び出して JSON を返す（混雑・上限時は軽量モデルで再試行） */
function gemini_(parts, opt) {
  opt = opt || {};
  const props = PropertiesService.getScriptProperties();
  const key = props.getProperty('GEMINI_API_KEY');
  if (!key) throw new Error('AIのAPIキーが未設定です（食事タブの「AI設定」から登録してください）');
  const model = props.getProperty('GEMINI_MODEL') || 'gemini-3.8-flash';
  const body = { contents: [{ role: 'user', parts: parts }], generationConfig: { temperature: 0.2 } };
  if (opt.search) body.tools = [{ google_search: {} }]; else body.generationConfig.responseMimeType = 'application/json';
  const call = m => UrlFetchApp.fetch('https://generativelanguage.googleapis.com/v1beta/models/' + m + ':generateContent', {
    method: 'post', contentType: 'application/json', headers: { 'x-goog-api-key': key },
    payload: JSON.stringify(body), muteHttpExceptions: true });
  let res = call(model);
  if ([404, 429, 500, 503].indexOf(res.getResponseCode()) >= 0) res = call('gemini-3.5-flash-lite');
  const code = res.getResponseCode();
  if (code !== 200) {
    if (code === 429) throw new Error('今日のAIの無料枠を使い切りました。夕方（日本時間16〜17時ごろ）にリセットされます。それまでは数字で入力してください');
    let msg = res.getContentText().slice(0, 300);
    try { msg = JSON.parse(res.getContentText()).error.message; } catch (e) {}
    throw new Error('AIの分析に失敗しました（' + code + '）: ' + msg);
  }
  const j = JSON.parse(res.getContentText());
  const txt = (((j.candidates || [])[0] || {}).content || {}).parts ? j.candidates[0].content.parts.map(p => p.text || '').join('') : '';
  const mm = txt.match(/\{[\s\S]*\}/);
  try { return JSON.parse(mm ? mm[0] : txt); } catch (e) { throw new Error('AIの返答を読み取れませんでした'); }
}

/* ---------- バーコード ---------- */

/** Open Food Facts で商品を検索（日本の商品は未登録のものも多い） */
function lookupBarcode(k, code) {
  check_(k);
  code = String(code || '').replace(/\D/g, '');
  if (code.length < 8) throw new Error('バーコードの数字が足りません');
  const res = UrlFetchApp.fetch('https://world.openfoodfacts.org/api/v2/product/' + code +
    '.json?fields=product_name,product_name_ja,brands,quantity,serving_size,nutriments', {
    muteHttpExceptions: true, headers: { 'User-Agent': 'RenshuNote/1.0 (personal training log)' } });
  if (res.getResponseCode() !== 200) return { found: false, code: code };
  const j = JSON.parse(res.getContentText());
  if (j.status !== 1 || !j.product) return { found: false, code: code };
  const p = j.product, n = p.nutriments || {};
  const hasServing = n['energy-kcal_serving'] != null;
  const pick = key => Number(n[key + (hasServing ? '_serving' : '_100g')]) || 0;
  const kcal = n['energy-kcal' + (hasServing ? '_serving' : '_100g')];
  if (kcal == null) return { found: false, code: code, name: p.product_name_ja || p.product_name || '' };
  return {
    found: true, code: code, source: 'Open Food Facts',
    name: [p.brands, p.product_name_ja || p.product_name].filter(Boolean).join(' '),
    basis: hasServing ? ('1食（' + (p.serving_size || '') + '）') : '100g', quantity: p.quantity || '',
    kcal: Math.round(Number(kcal) || 0), protein: pick('proteins'), fat: pick('fat'), carbs: pick('carbohydrates')
  };
}

/** バーコードの写真から数字だけ読み取る（端末で読めなかったとき用） */
function readBarcodeAI(k, img) {
  check_(k);
  const r = gemini_([{ text: '写真のバーコード（JAN/EAN）の下に印字された数字を読み取り、{"code":"数字のみ"} のJSONだけを返す。読めなければ code は空文字。' },
    { inline_data: { mime_type: 'image/jpeg', data: img } }]);
  return String(r.code || '').replace(/\D/g, '');
}

/** 栄養成分表示の写真から数値を読み取る */
function readLabel(k, img) {
  check_(k);
  const r = gemini_([{ text: [
    '食品パッケージの「栄養成分表示」の写真です。表示の数値をそのまま読み取ってください。推定はしない。',
    '基準量（例：1袋(60g)当たり、100g当たり、1本当たり）も読み取る。商品名が写っていれば name に入れる。',
    '次のJSONだけを返す: {"name":"","basis":"1袋(60g)当たり","kcal":0,"protein":0,"fat":0,"carbs":0}',
    '炭水化物の表示がなく糖質と食物繊維がある場合は合計を carbs にする。読めない場合は kcal を null にする。'].join('\n') },
    { inline_data: { mime_type: 'image/jpeg', data: img } }]);
  return { name: String(r.name || ''), basis: String(r.basis || ''), kcal: r.kcal == null ? null : Math.round(Number(r.kcal) || 0),
    protein: Number(r.protein) || 0, fat: Number(r.fat) || 0, carbs: Number(r.carbs) || 0 };
}

function logClientError(msg) { console.error('CLIENT: ' + msg); }

/** データベースにない商品を、AIにGoogle検索で調べてもらう（無料枠では使えない場合あり） */
function lookupBarcodeWeb(k, code) {
  check_(k);
  code = String(code || '').replace(/\D/g, '');
  try {
    const r = gemini_([{ text: [
      'JANコード「' + code + '」の日本の食品をGoogle検索で調べ、メーカー公式などの栄養成分表示を確認してください。',
      '見つからない・確信が持てない場合は found を false にする。推定値は使わない。',
      '次のJSONだけを返す: {"found":true,"name":"メーカー名 商品名","basis":"1包装当たり","kcal":0,"protein":0,"fat":0,"carbs":0}'].join('\n') }], { search: true });
    if (!r.found || r.kcal == null) return { found: false, code: code };
    return { found: true, code: code, source: 'ネット検索(AI)', name: String(r.name || ''), basis: String(r.basis || ''),
      kcal: Math.round(Number(r.kcal) || 0), protein: Number(r.protein) || 0, fat: Number(r.fat) || 0, carbs: Number(r.carbs) || 0 };
  } catch (e) {
    return { found: false, code: code, error: String(e.message || e) };
  }
}

/* ---------- 筋トレメニュー作成（AI） ---------- */
function makePdf(k, html, name) {
  check_(k);
  const pdf = Utilities.newBlob(html, 'text/html', 'report.html').getAs('application/pdf').setName(name || 'report.pdf');
  return Utilities.base64Encode(pdf.getBytes());
}

function generateRunMenu(k, req) {
  check_(k);
  const prompt = [
    'あなたはプロボクサー専門のコンディショニングコーチです。以下の選手情報から、1週間（月〜日）の走り（ロードワーク）メニューを作ってください。',
    '',
    '【選手情報】', JSON.stringify(req),
    '',
    '【考え方のルール】',
    '- goal（今いちばん伸ばしたいこと）を重視する。目的はボクシングの試合で3分×ラウンドを戦い抜くスタミナ、ダッシュ力、回復力。マラソン選手のような走り込みにはしない。',
    '- 種類は ロード（ゆっくり長く・LSD）、インターバル（3分速く＋1分ジョグなどラウンドを意識）、ダッシュ（20〜50m全力）、坂ダッシュ、トレッドミル のどれかを type の先頭に入れる。',
    '- upcoming7days（今日から7日間、その週だけの変更も反映した予定）と schedule を最優先で守る。出発前・帰宅後など空いている時間を time に具体的に書く。夜勤・夜勤明けは休みか軽いジョグ。',
    '- 各日の runWhen / runTime は選手が希望するロードワークのタイミング（起床後・出勤前・帰宅後・ジム練習の前後など、runTime があればその時刻）。「おまかせ」以外は最優先でそのタイミングにし、time に「起床後 6:00」のように書く。起床後の場合は空腹なので最初はゆっくり入り、水分をとるよう detail に一言入れる。ロードワークの予定がついている曜日を走る日の第一候補にする。',
    '- スパーの前日と当日は強度の高い走り（インターバル・ダッシュ）を入れない。ジム練習の日は走らないか、朝に軽いジョグ程度。strengthDays（筋トレの日）の脚の日と高強度の走りは同じ日に重ねない。',
    '- 週1日以上は完全休養。強い日の翌日は軽くする。',
    '- 計量までの週数で期分け：8週以上→ロード中心で土台作り、7〜3週→インターバルやダッシュを増やす、2週以内→量を減らし強度は短く保つ、計量週→軽いジョグのみ。減量中は走りすぎて筋肉を落とさないよう量を控えめに。',
    '- recent（最近の記録）があれば、そのペースを基準に具体的なペースや本数を書く。記録がなければRPE（きつさ1〜10）や「会話できるペース」などで書く。',
    '- 脚や腰の痛み（pains）があれば走りを減らし、縄跳びやバイクなど負担の少ない代わりを detail に書く。',
    '- 日本語で、短くわかりやすく。',
    '',
    '次のJSONだけを返す:',
    '{"summary":"今の時期の方針を2文で",',
    '"week":[{"day":"月","type":"ロード / インターバル / ダッシュ / 坂ダッシュ / トレッドミル / ジム練習 / 休み など","time":"例 6:00","distance":6,"duration":"例 40分","detail":"アップ・本数・休憩・ダウンまで具体的に（60字以内）","pace":"ペースや強さの目安","why":"ねらい（25字以内）"}],',
    '"cautions":["注意点を2〜3個"]}',
    'week は月〜日の7日分。走らない日は distance を 0 にする。distance は km の数値。'
  ].join('\n');
  const out = gemini_([{ text: prompt }]);
  if (!out.week || !out.week.length) throw new Error('メニューを作れませんでした。もう一度試してください');
  return out;
}

function generateMenu(k, req) {
  check_(k);
  const prompt = [
    'あなたはプロボクサー専門のストレングス&コンディショニングコーチです。以下の選手情報から、1週間（月〜日）の筋トレ中心のメニューを作ってください。',
    '',
    '【選手情報】', JSON.stringify(req),
    '',
    '【考え方のルール】',
    '- 目的はボクシングの競技力（パンチ力・スピード・スタミナ・打たれ強さ・ケガ予防）。ボディビル的な筋肥大は狙わない。階級（体重）を上げないよう注意する。',
    '- スクワット・デッドリフト・ベンチプレスなどの大きな種目（コンパウンド）を軸に、苦手に直結する種目を加える。メディシンボール投げ・ジャンプなどパワー系も適宜。',
    '- 苦手ごとの重点例：パンチ力→下半身と体幹の回旋パワー、手が遅い→軽負荷で速く動かすパワー種目、腕が上がらない→肩まわりの持久力、打たれ弱い→首・僧帽筋、体幹がブレる→抗回旋の体幹、踏み込み→片脚種目とジャンプ、スタミナ→サーキットやインターバル（心拍を意識）、体が硬い→可動域トレーニング。',
    '- profile.schedule が曜日ごとの予定（仕事の種類、出発・出勤・退勤・帰宅の時刻、その日の予定、練習の開始時刻、メモ）。これを最優先で守る。',
    '- 各曜日の type は予定に合わせる（ジム練習・スパーと書かれた日はその通りにし、筋トレを足すなら量を控えめに）。「完全休養」の日は何も入れない。「筋トレOK」の日や仕事の休みの日を筋トレの候補にする。',
    '- time は、出発前・帰宅後・練習の前後など、その日の空いている時間から具体的に決める（例：帰宅19:00・練習20:00の日なら、練習後は避けて翌朝にするなど）。移動時間や食事・入浴も考え、就寝の2時間前以降の高強度は避ける。',
    '- 各日の strWhen / strTime は選手が希望する筋トレのタイミング（起床後・出勤前・昼休み・帰宅後・ジム練習の前後・寝る前など、strTime があればその時刻）。「おまかせ」以外は最優先でそのタイミングにし、time に書く。runWhen / runTime はロードワークの時間なので筋トレを重ねない。寝る前を希望された場合は軽め（自重・体幹など）にする。',
    '- 夜勤の日・夜勤明けの日は軽めか休み。スパーの前日は脚と全身の高強度を入れない。スパーの当日は筋トレしない。',
    '- 予定がない曜日は、起床・就寝時刻と、仕事があればその時刻から、無理のない時間を選ぶ。',
    '- upcoming7days は今日から7日間の日付つき予定（基本の予定に、その週だけの変更を反映したもの。_ov が true の日は変更あり）。基本は曜日ごとの予定で組み、今週の変更がある日はその日に合わせる。',
    '- ジム練習と同じ日にやる場合は、練習の後か別の時間にし、量を控えめに。スパーリングがありそうな日の前日に脚の高強度はしない。週に最低1日は完全休養。',
    '- 筋トレできる日数と1回の時間（分）と場所・器具を厳守する。器具なしなら自重・タオル・チューブなどで代用。',
    '- 試合（計量）までの週数で期分け：8週以上→筋力とパワーの土台、7〜3週→パワー中心で量は維持、2週以内→量を半分程度に減らし疲労を抜く、計量週→筋トレはしないか、ごく軽く。減量期は量を控えめにし、筋力の維持を優先。',
    '- ケガ・痛みのある部位には負荷をかけず、代わりの種目にする。痛みが強い場合は医療機関の受診を cautions に書く。',
    '- 最近の記録（recent）があれば重量の目安に使う。重量は「RPE7〜8で」など、きつさで書いてよい。',
    '- 日本語で、初心者にもわかる短い説明にする。',
    '',
    '次のJSONだけを返す:',
    '{"summary":"今の時期の方針を2〜3文で","policy":["方針の箇条書き3〜5個"],',
    '"week":[{"day":"月","type":"筋トレA / ジム練習 / ジム練習+筋トレ / ロードワーク / 休み など","time":"例 6:30〜7:15","duration":"例 45分","focus":"その日のねらい（筋トレがある日）",',
    '"exercises":[{"name":"種目名","part":"脚・背中・体幹・肩・首・全身など","sets":3,"reps":"5回 / 30秒 など","rest":"90秒","how":"やり方とフォームのポイント（40字以内）","why":"どの苦手に効くか（30字以内）","steps":["動きの手順を初心者向けに3つ（各25字以内）"],"illust":"squat / deadlift / bench / pullup / pushup / lunge / split_squat / plank / mb_throw / mb_slam / hip_thrust / shoulder_press / kb_swing / box_jump / row のうち動きが最も近いもの。近いものがなければ空文字"}]}],',
    '"cautions":["注意点"]}',
    'week は月〜日の7日分。筋トレのない日は exercises を空配列にする。'
  ].join('\n');
  const out = gemini_([{ text: prompt }]);
  if (!out.week || !out.week.length) throw new Error('メニューを作れませんでした。もう一度試してください');
  return out;
}
