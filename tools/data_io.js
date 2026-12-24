/**
 * 讀寫 data.js（tools/ 底下會改資料的腳本共用），確保欄位順序與格式只有一種。
 */
const fs = require('fs');
const path = require('path');

const DATA_JS = path.join(__dirname, '..', 'data.js');

const KEY_ORDER = ['name', 'city', 'district', 'category', 'type', 'purpose', 'style', 'price', 'budget',
                   'address', 'phone', 'hours', 'lat', 'lng', 'placeId', 'rating', 'ratingCount',
                   'awards', 'special', 'status', 'note'];

const barKey = b => `${b.name}|${b.city}`;
const round6 = n => Math.round(n * 1e6) / 1e6;

function loadBars() {
  const src = fs.readFileSync(DATA_JS, 'utf8');
  const { BARS } = new Function(src + '; return { BARS };')();
  return { src, BARS };
}

// 不在 KEY_ORDER 裡的欄位排在最後，不能默默丟掉
function toLine(b) {
  const keys = [...KEY_ORDER, ...Object.keys(b).filter(k => !KEY_ORDER.includes(k))];
  return '  {' + keys.filter(k => b[k] !== undefined).map(k => `${k}: ${JSON.stringify(b[k])}`).join(', ') + '},';
}

function writeBars(src, bars) {
  const header = src.slice(0, src.indexOf('const BARS = ['));
  const lines = [];
  let lastCity = '';
  for (const b of bars) {
    if (b.city !== lastCity) { lines.push('', `  // ───── ${b.city} ─────`); lastCity = b.city; }
    lines.push(toLine(b));
  }
  fs.writeFileSync(DATA_JS, header + 'const BARS = [\n' + lines.join('\n') + '\n];\n');
}

module.exports = { KEY_ORDER, barKey, round6, loadBars, writeBars };
