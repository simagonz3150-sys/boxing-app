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
  spar:     { name: 'スパーリング', weather: false,
              headers: ['ID','記録日時','日付','相手','相手の構え','相手のタイプ','ラウンド数','内容','良かった点','課題','自己評価(1-5)','メモ'] },
};
const SETTINGS_SHEET = '設定';
const SETTING_KEYS = ['目標体重(kg)','計量日','階級','地点名','緯度','経度'];

/* ---------- Webアプリ ---------- */

function doGet(e) {
  const key = (e && e.parameter && e.parameter.k) || '';
  if (!appKey_() || key !== appKey_()) {
    return HtmlService.createHtmlOutput('<meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<div style="font-family:sans-serif;padding:40px;text-align:center">パスコードが違います。<br>入口ページから開き直してください。</div>')
      .setTitle('練習ノート');
  }
  const t = HtmlService.createTemplateFromFile('index');
  t.key = key;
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
