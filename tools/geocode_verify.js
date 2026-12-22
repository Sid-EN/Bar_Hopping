#!/usr/bin/env node
/**
 * 檢查已抓到的座標是否真的對應到該店，把配錯的清掉並重寫 data.js。
 * Nominatim 有時會把「Light House」配到花蓮的燈塔、把某條「中正路」配到隔壁區的
 * 同名路上。標錯位置比沒有位置更糟，所以對不上就直接留空（判斷規則見 geo_match.js）。
 *
 * 只動「快取裡有紀錄、但對不上」的店；人工填的座標沒有快取紀錄，不會被清掉。
 *
 * 用法：
 *   node tools/geocode_verify.js            # 清掉配錯的座標
 *   node tools/geocode_verify.js --dry-run  # 只列出來，不改檔案
 */
const fs = require('fs');
const path = require('path');
const { mismatch } = require('./geo_match.js');
const { barKey, loadBars, writeBars } = require('./data_io.js');

const CACHE = path.join(__dirname, 'geocode_cache.json');
const DRY_RUN = process.argv.includes('--dry-run');

const { src, BARS } = loadBars();
const cache = JSON.parse(fs.readFileSync(CACHE, 'utf8'));

let kept = 0;
const wrong = new Set();
for (const bar of BARS) {
  const r = cache[barKey(bar)];
  if (!r) continue;
  const reason = mismatch(bar, r.matched);
  if (!reason) { kept++; continue; }
  console.log(`  ${reason}：${bar.name}（${bar.city}${bar.district || ''}）→ 實際配到：${r.matched.slice(0, 60)}`);
  cache[barKey(bar)] = null;
  wrong.add(bar);
}

if (!DRY_RUN && wrong.size) {
  fs.writeFileSync(CACHE, JSON.stringify(cache, null, 2));
  writeBars(src, BARS.map(b => (wrong.has(b) ? { ...b, lat: undefined, lng: undefined } : b)));
}

console.log(`\n驗證完成：吻合 ${kept} 筆、配錯 ${wrong.size} 筆${DRY_RUN ? '（--dry-run：未修改檔案）' : ''}`);
