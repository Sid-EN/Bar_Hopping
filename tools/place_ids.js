#!/usr/bin/env node
/**
 * 查每間店在 Google 地圖上的地點 ID（placeId），讓「導航」直接開到正確的那間店。
 *
 * 用法：
 *   node tools/place_ids.js --set-key     # 貼上金鑰，存成 tools/.api_key（不會上傳到 GitHub）
 *   node tools/place_ids.js --dry-run     # 只看還剩幾間、這個月還能查幾次，不連線
 *   node tools/place_ids.js --limit=20    # 先查 20 間試試
 *   node tools/place_ids.js               # 查完剩下的
 *
 * 兩條規則寫死在程式裡：
 *   1. 不花錢：只要求 Text Search Pro 等級以下的欄位（每月免費 5,000 次），
 *      每次送出前先記帳，一個月最多 4,500 次，到了就停。
 *   2. 只存地點 ID：Google 的政策不允許保存查到的店名、地址、電話、評分等內容。
 *      回傳的店名與地址只在記憶體裡拿來核對，不寫進任何檔案。
 */
const fs = require('fs');
const path = require('path');
const { isSamePlace, roadOf, norm, words } = require('./geo_match.js');
const { barKey, loadBars, writeBars } = require('./data_io.js');

const KEY_FILE = path.join(__dirname, '.api_key');
const STATE_FILE = path.join(__dirname, 'place_ids_state.json');
const ENDPOINT = 'https://places.googleapis.com/v1/places:searchText';
const MONTH_CAP = 4500;
// 加欄位前先查它屬於哪個計費等級。rating、電話、營業時間都是 Enterprise，不能加
const FIELDS = ['places.id', 'places.displayName', 'places.formattedAddress', 'places.location', 'places.businessStatus'];
const WORKERS = 4;
const PER_MINUTE = 540;          // 送太快會被 Google 擋下

// ---------- 每月用量 ----------
// Google 的帳單月份以太平洋時間計算
const billingMonth = (d = new Date()) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit' }).format(d).slice(0, 7);

class Budget {
  constructor(file = STATE_FILE, now = () => new Date()) {
    this.file = file;
    this.now = now;
    // 檔案存在卻讀不懂時直接報錯停下，不能當成 0 次重新計算
    this.state = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : { month: '', calls: 0, checked: {} };
    this.roll();
  }
  roll() {
    const m = billingMonth(this.now());
    if (this.state.month !== m) { this.state.month = m; this.state.calls = 0; }
  }
  left() { this.roll(); return Math.max(0, MONTH_CAP - this.state.calls); }
  // 送出前先扣，失敗也算一次：寧可少查，不能少算
  take() {
    if (this.left() <= 0) return false;
    this.state.calls++;
    this.save();
    return true;
  }
  save() { fs.writeFileSync(this.file, JSON.stringify(this.state, null, 1)); }
}

// ---------- 核對是不是同一間 ----------
const plain = s => norm(s).toLowerCase().replace(/[^\p{L}\p{N}]/gu, '')
  .replace(/餐酒館|小酒館|酒吧|居酒屋|cocktail|bar|bistro|taipei|台北|lounge|pub|restaurant|izakaya/g, '');
const grams = s => { const g = new Set(); for (let i = 0; i < s.length - 1; i++) g.add(s.slice(i, i + 2)); return g; };
function similarity(a, b) {
  const x = plain(a), y = plain(b);
  if (x && x === y) return 1;
  const p = grams(x), q = grams(y);
  if (!p.size || !q.size) return 0;
  let n = 0;
  for (const g of p) if (q.has(g)) n++;
  return n / Math.min(p.size, q.size);
}
const dash = s => norm(s).replace(/[-－–~]/g, '之').replace(/(\d+)號之(\d+)/, '$1之$2號');
const doorOf = s => (dash(s).match(/(\d+(?:之\d+)?)號/) || dash(s).match(/No\.(\d+(?:之\d+)?)/) || [])[1] || '';
const laneOf = s => (dash(s).match(/(\d+)巷/) || [])[1] || '';
// 樓層：兩邊都有寫才比。「地下1樓」「B1」統一成 -1
const floorOf = s => {
  const m = norm(s).match(/(B|地下)?(\d+)(?:樓|F)|B(\d+)/i);
  return m ? (m[3] ? -m[3] : m[1] ? -m[2] : +m[2]) : null;
};
const metres = (a, b) => Math.hypot((a.lat - b.latitude) * 111000,
  (a.lng - b.longitude) * 111000 * Math.cos(a.lat * Math.PI / 180));

// 只給人在畫面上核對用，不寫進檔案
const nameOf = p => (p.displayName && p.displayName.text) || '';
const brief = p => `${nameOf(p)}｜${p.formattedAddress || ''}${p.businessStatus && p.businessStatus !== 'OPERATIONAL' ? '｜' + p.businessStatus : ''}`;

// Google 有時用簡體回傳地址；金門、馬祖的地址常常只有郵遞區號，沒有縣市
const TRAD = { 县: '縣', 区: '區', 园: '園', 东: '東', 莲: '蓮', 兰: '蘭', 云: '雲', 龙: '龍', 乡: '鄉', 镇: '鎮',
  湾: '灣', 坜: '壢', 桥: '橋', 门: '門', 连: '連', 义: '義', 业: '業', 兴: '興' };
const googleAddr = p => norm(p.formattedAddress).replace(/[\u4e00-\u9fff]/g, c => TRAD[c] || c);
const OUTLYING = { 金門縣: /^89[0-6]/, 連江縣: /^(209|21[0-2])/ };
const inCity = (bar, addr) => addr.includes(norm(bar.city)) || !!(OUTLYING[bar.city] && OUTLYING[bar.city].test(addr));

// 店名開頭的那個詞相同嗎？「昨日 Yesterday Bar」與「昨日 23:59」。只在門牌相同時使用
function sameLead(a, b) {
  const lead = words(a)[0] || '';
  const place = words(b);
  return lead.length >= 2 ? place.join('').includes(lead) : !!lead && place[0] === lead;
}

function matches(bar, place) {
  const name = nameOf(place);
  const addr = googleAddr(place);
  if (!inCity(bar, addr)) return false;
  const sim = similarity(bar.name, name);
  const alike = sim >= 0.5 || isSamePlace(bar.name, name);
  const road = bar.address && roadOf(bar.address);
  const sameDoor = !!(road && doorOf(bar.address) && addr.includes(road) &&
    doorOf(addr) === doorOf(bar.address) && laneOf(addr) === laneOf(bar.address));
  // 同一個門牌、不同樓層、店名又不太像，多半是同品牌的另一間店
  const f1 = floorOf(bar.address), f2 = floorOf(addr);
  if (f1 !== null && f2 !== null && f1 !== f2 && sim < 0.8) return false;
  if (sameDoor && (alike || sameLead(bar.name, name))) return true;
  const near = typeof bar.lat === 'number' && place.location ? metres(bar, place.location) : Infinity;
  if (sim >= 0.8 && near < 300) return true;
  // 沒有門牌也沒有座標的店，只接受店名完全相同而且同一個行政區
  return !bar.address && typeof bar.lat !== 'number' && sim === 1 && !!bar.district && addr.includes(norm(bar.district));
}

// 符合的不只一個時取店名最像的；一樣像就取 Google 排前面的
const pick = (bar, places) => (places || []).filter(p => p.id && matches(bar, p))
  .reduce((best, p) => (!best || similarity(bar.name, nameOf(p)) > similarity(bar.name, nameOf(best)) ? p : best), null);

// ---------- 查詢 ----------
class StopError extends Error {}

async function search(bar, key, fetchFn = fetch) {
  const where = bar.address ? bar.address.replace(/(號).*$/, '$1') : bar.city + (bar.district || '');
  const body = { textQuery: `${bar.name} ${where}`, languageCode: 'zh-TW', regionCode: 'TW', pageSize: 5 };
  if (typeof bar.lat === 'number') {
    body.locationBias = { circle: { center: { latitude: bar.lat, longitude: bar.lng }, radius: 500 } };
  }
  const res = await fetchFn(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-Goog-Api-Key': key, 'X-Goog-FieldMask': FIELDS.join(',') },
    body: JSON.stringify(body)
  });
  if (res.ok) return (await res.json()).places || [];
  const text = (await res.text()).split(key).join('（金鑰）');
  let msg = text.slice(0, 200);
  try { msg = JSON.parse(text).error.message; } catch (e) { /* 不是 JSON 就用原文 */ }
  // 金鑰、權限、配額的問題重試也沒用，馬上停
  if ([400, 401, 403, 429].includes(res.status)) throw new StopError(`Google 拒絕查詢（${res.status}）：${msg}`);
  throw new Error(`HTTP ${res.status}：${msg}`);
}

async function run({ bars, key, budget, limit = Infinity, fetchFn = fetch, onSave = () => {}, log = console.log, pace = false }) {
  const todo = bars.filter(b => !b.placeId && !b.status && !budget.state.checked[barKey(b)]);
  const out = { found: 0, none: [], loose: [], closed: [], sent: 0, stopped: '' };
  let i = 0, fails = 0, slot = 0;
  const gap = pace ? 60000 / PER_MINUTE : 0;
  const wait = () => {
    slot = Math.max(Date.now(), slot + gap);
    return new Promise(r => setTimeout(r, slot - Date.now()));
  };
  const worker = async () => {
    while (!out.stopped && i < todo.length && out.sent < limit) {
      if (!budget.take()) { out.stopped = `這個月已經查了 ${MONTH_CAP} 次，先停下來`; return; }
      const bar = todo[i++];
      out.sent++;
      try {
        if (gap) await wait();
        const places = await search(bar, key, fetchFn);
        fails = 0;
        const hit = pick(bar, places);
        if (hit) {
          bar.placeId = hit.id;
          out.found++;
          if (similarity(bar.name, nameOf(hit)) < 0.8) out.loose.push([bar, brief(hit)]);
          if (hit.businessStatus && hit.businessStatus !== 'OPERATIONAL') out.closed.push([bar, hit.businessStatus]);
        } else {
          budget.state.checked[barKey(bar)] = billingMonth(budget.now());
          out.none.push([bar, places.length ? brief(places[0]) : '沒有結果']);
        }
        if (out.sent % 200 === 0) { onSave(); log(`已查 ${out.sent} 間，找到 ${out.found}`); }
      } catch (e) {
        if (e instanceof StopError) { out.stopped = e.message; return; }
        if (++fails >= 5) { out.stopped = `連續失敗太多次：${e.message}`; return; }
      }
    }
  };
  await Promise.all(Array.from({ length: WORKERS }, worker));
  budget.save();
  onSave();
  return out;
}

// ---------- 存金鑰 ----------
// 貼上時可能夾帶終端機的控制碼、引號或空白，先清掉
const cleanKey = s => String(s).replace(/\x1b\[\d*~/g, '').replace(/[\x00-\x1f\x7f\s"'`\u200b\ufeff]/g, '');

// 回傳 null 代表可以存；字串是給使用者看的原因，不能包含輸入的內容
function keyProblem(key) {
  if (!key) return '沒有收到內容。請改用滑鼠右鍵貼上，再按 Enter';
  if (!/^[\w-]+$/.test(key)) return `收到 ${key.length} 個字元，但裡面有金鑰不會出現的符號，請確認只複製了金鑰本身`;
  if (key.length < 30) return `只收到 ${key.length} 個字元，Google 金鑰通常是 39 個，可能沒有複製完整`;
  return null;
}

// 用一般的整行輸入，Ctrl+V 和滑鼠右鍵都能貼。
// 不用隱藏輸入的 raw mode：在 Windows 主控台裡按 Ctrl+V 只會收到按鍵代碼，收不到貼上的內容
function askKey() {
  return new Promise(resolve => {
    const rl = require('readline').createInterface({ input: process.stdin, terminal: false });
    let got = '';
    console.log('請貼上金鑰，然後按 Enter（按完會從畫面上清掉）：');
    rl.once('line', line => {
      got = line;
      if (process.stdout.isTTY) process.stdout.write('\x1b[1A\x1b[2K');
      rl.close();
    });
    rl.once('close', () => resolve(cleanKey(got)));
  });
}

async function main(args) {
  if (args.includes('--set-key')) {
    const key = await askKey();
    const problem = keyProblem(key);
    if (problem) throw new Error(`${problem}。沒有存檔，請再執行一次`);
    fs.writeFileSync(KEY_FILE, key, { mode: 0o600 });
    console.log('已存到 tools/.api_key，這個檔案不會上傳到 GitHub。');
    return;
  }
  const arg = args.find(a => a.startsWith('--limit='));
  const limit = arg ? Number(arg.slice(8)) : Infinity;
  if (!(limit > 0)) throw new Error('--limit 須為正整數');

  const { src, BARS } = loadBars();
  const budget = new Budget();
  const left = BARS.filter(b => !b.placeId && !b.status && !budget.state.checked[barKey(b)]).length;
  console.log(`待查 ${left} 間，這個月已用 ${budget.state.calls} 次，還能查 ${budget.left()} 次`);
  if (args.includes('--dry-run')) return;

  const key = process.env.GOOGLE_MAPS_API_KEY || (fs.existsSync(KEY_FILE) ? fs.readFileSync(KEY_FILE, 'utf8').trim() : '');
  if (!key) throw new Error('還沒有金鑰，請先執行 node tools/place_ids.js --set-key');

  const r = await run({ bars: BARS, key, budget, limit, pace: true, onSave: () => writeBars(src, BARS) });
  const label = b => `  ${b.name}（${b.city}${b.district || ''}）`;
  const pair = ([b, g]) => `${label(b)} ${(b.address || '').slice(3)} → ${g}`;
  console.log(`\n查了 ${r.sent} 間：找到 ${r.found}、對不上 ${r.none.length}。這個月已用 ${budget.state.calls}／${MONTH_CAP} 次`);
  if (r.none.length) console.log(`\n對不上，沒有存 ID：\n${r.none.map(pair).join('\n')}`);
  if (r.loose.length) console.log(`\n已存 ID，但店名寫法差比較多，請看一下是不是同一間：\n${r.loose.map(pair).join('\n')}`);
  if (r.closed.length) console.log(`\n地圖標示歇業，請人工確認：\n${r.closed.map(([b, s]) => `${label(b)} ${s}`).join('\n')}`);
  if (r.stopped) { console.log(`\n${r.stopped}`); process.exitCode = 1; }
}

module.exports = { Budget, FIELDS, MONTH_CAP, billingMonth, cleanKey, keyProblem, matches, pick, run, search };

if (require.main === module) {
  main(process.argv.slice(2)).catch(e => { console.error(e.message); process.exit(1); });
}
