#!/usr/bin/env node
/**
 * 用 OpenStreetMap Nominatim 補上酒吧經緯度（免費、免金鑰），供地圖模式與跑吧路線使用。
 *
 * 用法：
 *   node tools/geocode.js            # 抓取並寫回 data.js（會沿用快取）
 *   node tools/geocode.js --dry-run  # 只抓取，不改 data.js
 *
 * 注意：Nominatim 規定每秒最多 1 次查詢，新增 100 間大約要跑 5~10 分鐘。
 *      結果會邊抓邊存到 tools/geocode_cache.json，中斷後重跑不會白費。
 *      OSM 在台灣的門牌覆蓋不完整，查不到的店不會亂填，就是留空。
 *      縣市、行政區、店名或路名對不上的結果也一律不採用（見 geo_match.js）。
 *      data.js 裡已經有座標、快取卻沒有的店（人工填的）會直接沿用，不會重查。
 */
const fs = require('fs');
const path = require('path');

const { mismatch } = require('./geo_match.js');
const { barKey, round6, loadBars, writeBars } = require('./data_io.js');

const CACHE = path.join(__dirname, 'geocode_cache.json');
const UA = 'BarHopping-TaiwanBarBible/1.0 (https://github.com/Sid-EN/Bar_Hopping)';
const DRY_RUN = process.argv.includes('--dry-run');

// 台灣本島與離島的合理經緯度範圍，用來擋掉明顯抓錯的結果
const BOUNDS = { latMin: 21.5, latMax: 26.5, lngMin: 118.0, lngMax: 122.2 };
const inTaiwan = (lat, lng) => lat > BOUNDS.latMin && lat < BOUNDS.latMax && lng > BOUNDS.lngMin && lng < BOUNDS.lngMax;

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function query(params) {
  const url = 'https://nominatim.openstreetmap.org/search?' +
    new URLSearchParams({ format: 'json', limit: '1', countrycodes: 'tw', ...params });
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'zh-TW' } });
  if (res.status === 429) { console.log('  (被限速，暫停 10 秒)'); await sleep(10000); return null; }
  if (!res.ok) throw new Error('HTTP ' + res.status);
  const j = await res.json();
  if (!j.length) return null;
  const lat = parseFloat(j[0].lat), lng = parseFloat(j[0].lon);
  if (!inTaiwan(lat, lng)) return null;
  return { lat, lng, matched: j[0].display_name, osm: j[0].osm_type + '/' + j[0].osm_id };
}

// 由精確到寬鬆，逐一嘗試；一命中就停
function strategies(bar) {
  const list = [];
  const cityShort = bar.city.replace(/[市縣]$/, '');
  if (bar.address) {
    list.push({ q: bar.address });
    // 去掉樓層與括號補述
    const clean = bar.address.replace(/\s*[（(].*?[)）]\s*/g, '').replace(/\d+樓.*$/, '').trim();
    if (clean !== bar.address) list.push({ q: clean });
    // 只留到路名，去掉門牌號
    const street = clean.replace(/\d+(-\d+)?號.*$/, '').trim();
    if (street && street !== clean) list.push({ q: street });
  }
  list.push({ q: `${bar.name} ${cityShort}` });
  list.push({ q: bar.name });
  return list;
}

(async () => {
  const { src, BARS } = loadBars();
  let cache = fs.existsSync(CACHE) ? JSON.parse(fs.readFileSync(CACHE, 'utf8')) : {};

  let hit = 0, miss = 0, cached = 0, i = 0;
  for (const bar of BARS) {
    const key = barKey(bar);
    i++;
    if (cache[key] === undefined && bar.lat !== undefined) { cached++; hit++; continue; }
    if (cache[key] !== undefined) { cached++; if (cache[key]) hit++; else miss++; continue; }

    let found = null;
    for (const s of strategies(bar)) {
      try { found = await query(s); } catch (e) { console.log(`\n  ${bar.name}: ${e.message}`); }
      await sleep(1100);                      // 遵守 Nominatim 每秒 1 次的規範
      if (found && mismatch(bar, found.matched)) found = null;   // 對不上就不採用
      if (found) break;
    }
    cache[key] = found;
    found ? hit++ : miss++;
    fs.writeFileSync(CACHE, JSON.stringify(cache, null, 2));
    console.log(`[${i}/${BARS.length}] ${found ? '✓' : '✗'} ${bar.name}${found ? '  ' + found.lat.toFixed(4) + ',' + found.lng.toFixed(4) : ''}`);
  }

  console.log(`\n完成：命中 ${hit}、查無 ${miss}（其中 ${cached} 筆取自快取）`);
  if (DRY_RUN) { console.log('--dry-run：未修改 data.js'); return; }

  writeBars(src, BARS.map(bar => {
    const g = cache[barKey(bar)];
    return g ? { ...bar, lat: round6(g.lat), lng: round6(g.lng) } : bar;
  }));
  console.log(`data.js 已更新，${hit} 間有座標`);
})();
