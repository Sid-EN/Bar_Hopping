#!/usr/bin/env node
/**
 * 用 Google Places API (New) 補齊 data.js 的評分、地址、營業時間、電話、價位、座標。
 *
 * 用法：
 *   GOOGLE_MAPS_API_KEY=你的key node tools/enrich.js --dry-run   # 只抓取並產生報告，不改 data.js
 *   GOOGLE_MAPS_API_KEY=你的key node tools/enrich.js             # 抓取並寫回 data.js
 *   （加 --limit=200 可指定這次最多查幾間，預設 500；查過的會存快取，下次接著查）
 *   node tools/enrich.js --from-cache                            # 用既有快取重新產生 data.js（不呼叫 API）
 *
 * 說明：
 *   - 抓回來的原始結果會存在 tools/places_cache.json，重跑預設會沿用快取（省 API 費用）；
 *     要強制重抓某些店，刪掉快取中對應的項目，或加 --refresh 重抓超過 30 天的。
 *   - Google 資料視為權威來源，會覆蓋 address / phone / hours / rating / ratingCount / price / location。
 *   - 你自己整理的欄位（note、awards、special、style、category、type、purpose、budget）一律保留不動。
 *   - 查無結果或已歇業的店家不會被自動刪除，只會列在報告裡讓你人工判斷。
 */

const fs = require('fs');
const path = require('path');

const { isSamePlace, norm: normAddr } = require('./geo_match.js');
const { barKey, round6, loadBars, writeBars } = require('./data_io.js');

const ROOT = path.join(__dirname, '..');
const CACHE = path.join(__dirname, 'places_cache.json');
const REPORT = path.join(__dirname, 'enrich_report.md');

const args = process.argv.slice(2);
const DRY_RUN = args.includes('--dry-run');
const FROM_CACHE = args.includes('--from-cache');
const REFRESH = args.includes('--refresh');
// 金鑰來源：環境變數，或 tools/.api_key 檔案（已列入 .gitignore，不會被提交）
const KEY_FILE = path.join(__dirname, '.api_key');
const API_KEY = process.env.GOOGLE_MAPS_API_KEY ||
  (fs.existsSync(KEY_FILE) ? fs.readFileSync(KEY_FILE, 'utf8').trim() : '');

// 每次執行最多送出幾次查詢。店家已經超過 2,000 間，一次全查可能超過 Google 的
// 每月免費額度，所以分批跑：到上限就停，剩下的下次接著查（查過的都在快取裡）。
const LIMIT_ARG = args.find(a => a.startsWith('--limit='));
const MAX_REQUESTS = LIMIT_ARG ? Number(LIMIT_ARG.split('=')[1]) : 500;
// --refresh 只重抓 30 天內沒抓過的，這樣分批執行時才會往下輪，不會每次都重抓前 500 間
const FRESH_MS = 30 * 24 * 3600 * 1000;
const isCached = p => p !== undefined && !(REFRESH && !(p && Date.now() - Date.parse(p._at) < FRESH_MS));
let requestCount = 0;

const ENDPOINT = 'https://places.googleapis.com/v1/places:searchText';
const FIELDS = [
  'places.id', 'places.displayName', 'places.formattedAddress', 'places.shortFormattedAddress',
  'places.rating', 'places.userRatingCount', 'places.priceLevel', 'places.priceRange',
  'places.nationalPhoneNumber', 'places.regularOpeningHours.weekdayDescriptions',
  'places.location', 'places.businessStatus', 'places.websiteUri', 'places.googleMapsUri'
].join(',');

const PRICE_MAP = {
  PRICE_LEVEL_FREE: 1, PRICE_LEVEL_INEXPENSIVE: 1, PRICE_LEVEL_MODERATE: 2,
  PRICE_LEVEL_EXPENSIVE: 3, PRICE_LEVEL_VERY_EXPENSIVE: 3
};

// ---------- 呼叫 Places API ----------
async function searchPlace(bar) {
  requestCount++;
  const textQuery = `${bar.name} ${bar.city}${bar.district || ''} 酒吧`;
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': API_KEY,
      'X-Goog-FieldMask': FIELDS
    },
    body: JSON.stringify({ textQuery, languageCode: 'zh-TW', regionCode: 'TW', maxResultCount: 3 })
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${(await res.text()).slice(0, 300)}`);
  const json = await res.json();
  return (json.places || [])[0] || null;
}

// ---------- 把 Google 結果併入酒吧資料 ----------
function mergePlace(bar, place) {
  if (!place) return bar;
  const out = { ...bar };
  if (place.formattedAddress) out.address = place.formattedAddress.replace(/^\d{3,5}\s*/, '').replace(/^台灣/, '').trim();
  if (place.nationalPhoneNumber) out.phone = place.nationalPhoneNumber;
  if (typeof place.rating === 'number') out.rating = Math.round(place.rating * 10) / 10;
  if (typeof place.userRatingCount === 'number') out.ratingCount = place.userRatingCount;
  if (place.priceLevel && PRICE_MAP[place.priceLevel]) out.price = PRICE_MAP[place.priceLevel];
  const days = place.regularOpeningHours && place.regularOpeningHours.weekdayDescriptions;
  if (days && days.length) out.hours = compactHours(days);
  if (place.location) out.lat = round6(place.location.latitude), out.lng = round6(place.location.longitude);
  if (place.businessStatus && place.businessStatus !== 'OPERATIONAL') out.status = place.businessStatus;
  else delete out.status;
  return out;
}

// 「星期一: 20:00 – 02:00」×7 → 壓成精簡字串，連續同時段的日子會合併
function compactHours(days) {
  const parsed = days.map(d => {
    const i = d.indexOf(':');
    return { day: d.slice(0, i).replace('星期', '週'), time: d.slice(i + 1).trim() };
  });
  const groups = [];
  for (const p of parsed) {
    const last = groups[groups.length - 1];
    if (last && last.time === p.time) last.days.push(p.day);
    else groups.push({ time: p.time, days: [p.day] });
  }
  return groups.map(g => {
    const label = g.days.length > 2 ? `${g.days[0]}至${g.days[g.days.length - 1]}` : g.days.join('、');
    return g.time.includes('休息') || g.time.includes('Closed') ? `${label}公休` : `${label} ${g.time}`;
  }).join('；').replace(/\s+/g, ' ');
}

// ---------- 主流程 ----------
(async () => {
  if (!(MAX_REQUESTS > 0)) { console.error('--limit 須為正整數'); process.exit(1); }
  const { src, BARS } = loadBars();
  let cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};

  if (!FROM_CACHE) {
    if (!API_KEY) {
      console.error('缺少 API 金鑰，請擇一設定：');
      console.error('  1) echo "你的金鑰" > tools/.api_key      （檔案已被 .gitignore 排除）');
      console.error('  2) export GOOGLE_MAPS_API_KEY=你的金鑰');
      console.error('或用 node tools/enrich.js --from-cache 以既有快取重建 data.js（不需金鑰）');
      process.exit(1);
    }
    const todo = BARS.filter(b => !isCached(cache[barKey(b)])).length;
    console.log(`還有 ${todo} 間待查（其餘取自快取），這次最多查 ${MAX_REQUESTS} 間。`);
    let done = 0, hit = 0, miss = 0, failed = 0;
    for (const bar of BARS) {
      const key = barKey(bar);
      done++;
      if (isCached(cache[key])) { process.stdout.write(`\r[${done}/${BARS.length}] 快取 ${bar.name}`.padEnd(70)); continue; }
      if (requestCount >= MAX_REQUESTS) {
        console.log(`\n已達這次的上限 ${MAX_REQUESTS} 次，其餘下次再查（或用 --limit=N 調整）。`);
        break;
      }
      try {
        const place = await searchPlace(bar);
        cache[key] = place && { ...place, _at: new Date().toISOString() };
        place ? hit++ : miss++;
        process.stdout.write(`\r[${done}/${BARS.length}] ${place ? '✓' : '✗'} ${bar.name}`.padEnd(70));
      } catch (e) {
        // 網路或金鑰出錯不等於「查無此店」，不寫進快取，下次才會再查
        console.error(`\n  ${bar.name} 查詢失敗：${e.message}`);
        if (++failed >= 5) { console.error('連續失敗太多次，先停下來。'); break; }
        continue;
      }
      failed = 0;
      fs.writeFileSync(CACHE, JSON.stringify(cache, null, 2));   // 邊抓邊存，中斷也不會白跑
      await new Promise(r => setTimeout(r, 120));                 // 放慢一點，避免觸發速率限制
    }
    console.log(`\n查詢完成：命中 ${hit}、查無 ${miss}，實際送出 ${requestCount} 次 API 查詢`);
  }

  // 合併 + 產生報告
  const merged = [], notFound = [], closed = [], nameMismatch = [], stillMissing = [];
  for (const bar of BARS) {
    const place = cache[barKey(bar)];
    if (place === undefined) { merged.push(bar); continue; }
    if (place === null) { notFound.push(bar); merged.push(bar); continue; }
    const gName = (place.displayName && place.displayName.text) || '';
    // 店名或縣市對不起來就只列進報告，不併入，免得把別家店的地址蓋過來
    if (!isSamePlace(bar.name, gName) || !normAddr(place.formattedAddress).includes(bar.city)) {
      nameMismatch.push({ bar, gName, addr: place.formattedAddress, url: place.googleMapsUri });
      merged.push(bar);
      continue;
    }
    const m = mergePlace(bar, place);
    if (m.status) closed.push({ bar, status: m.status });
    if (!m.address || !m.hours || !m.rating) stillMissing.push(m);
    merged.push(m);
  }

  const cnt = k => merged.filter(b => b[k] !== undefined).length;
  const n = merged.length;
  const summary = ['rating', 'ratingCount', 'price', 'address', 'phone', 'hours', 'lat']
    .map(k => `| ${k} | ${cnt(k)} / ${n} | ${Math.round(cnt(k) / n * 100)}% |`).join('\n');

  const report = `# Google Places 補齊報告

產生時間：${new Date().toLocaleString('zh-TW')}

## 欄位覆蓋率
| 欄位 | 筆數 | 覆蓋率 |
|---|---|---|
${summary}

## ⚠️ 需要人工確認

### 查無 Google 商家（${notFound.length} 間）
${notFound.length ? notFound.map(b => `- ${b.name}（${b.city}${b.district || ''}）`).join('\n') : '（無）'}

### 已歇業或暫停營業（${closed.length} 間）
${closed.length ? closed.map(c => `- ${c.bar.name}（${c.bar.city}）→ ${c.status}`).join('\n') : '（無）'}

### 店名或縣市對不起來，未併入（${nameMismatch.length} 間）
${nameMismatch.length ? nameMismatch.map(x => `- 清單「${x.bar.name}」 → Google「${x.gName}」\n  ${x.addr || ''} ${x.url || ''}`).join('\n') : '（無）'}

### 補完後仍有欄位缺漏（${stillMissing.length} 間）
${stillMissing.length ? stillMissing.map(b => `- ${b.name}：缺 ${['address', 'hours', 'rating'].filter(k => !b[k]).join('、')}`).join('\n') : '（無）'}
`;
  fs.writeFileSync(REPORT, report);
  console.log(`\n報告已寫入 ${path.relative(ROOT, REPORT)}`);
  console.log(`  查無商家 ${notFound.length}｜已歇業 ${closed.length}｜疑似配錯 ${nameMismatch.length}｜仍有缺漏 ${stillMissing.length}`);

  if (DRY_RUN) { console.log('\n--dry-run：未修改 data.js'); return; }
  writeBars(src, merged);
  console.log(`data.js 已更新（${n} 間）`);
})();
