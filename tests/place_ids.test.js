#!/usr/bin/env node
/**
 * 地點 ID 工具的測試：不連網路，用假的回應確認三件事——
 * 不會超過免費額度、只存 ID、不會配錯店。
 * 執行：node tests/place_ids.test.js
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { Budget, FIELDS, MONTH_CAP, billingMonth, cleanKey, keyProblem, matches, pick, run } = require('../tools/place_ids.js');

let pass = 0, fail = 0;
const t = (name, cond, extra) => {
  cond ? pass++ : fail++;
  console.log(cond ? '  PASS' : '  FAIL', name, !cond && extra !== undefined ? '→ ' + extra : '');
};
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'place-ids-'));
let n = 0;
const file = () => path.join(dir, `state${n++}.json`);
const KEY = 'test-key-not-real';
const place = (id, name, address, lat, lng, businessStatus = 'OPERATIONAL') =>
  ({ id, displayName: { text: name }, formattedAddress: address, location: { latitude: lat, longitude: lng }, businessStatus });
const reply = places => async () => ({ ok: true, status: 200, json: async () => ({ places }) });
const refuse = (status, text) => async () => ({ ok: false, status, text: async () => text });
const quiet = () => {};
const many = k => Array.from({ length: k }, (_, i) => ({ name: `店${i}`, city: '台北市' }));

(async () => {
  console.log('\n費用');
  // Text Search Pro 以下的欄位；多一個 Enterprise 欄位，整次查詢就會用貴的價格計費
  const PRO = new Set(['places.id', 'places.displayName', 'places.formattedAddress', 'places.location', 'places.businessStatus']);
  t('只要求 Pro 等級以下的欄位', FIELDS.every(f => PRO.has(f)), FIELDS.join());
  t('每月上限低於免費的 5,000 次', MONTH_CAP < 5000);

  const f1 = file();
  fs.writeFileSync(f1, JSON.stringify({ month: billingMonth(), calls: MONTH_CAP - 3, checked: {} }));
  let sent = 0;
  const count = async (...a) => { sent++; return reply([])(...a); };
  const capped = await run({ bars: many(10), key: KEY, budget: new Budget(f1), fetchFn: count, log: quiet });
  t('到上限就停', sent === 3 && capped.stopped.includes(String(MONTH_CAP)), `送出 ${sent}`);
  const again = await run({ bars: many(10), key: KEY, budget: new Budget(f1), fetchFn: count, log: quiet });
  t('重新執行不會重新計算', sent === 3 && again.sent === 0, `送出 ${sent}`);

  let now = new Date('2026-12-31T20:00:00Z');
  const f2 = file();
  const b2 = new Budget(f2, () => now);
  b2.take();
  now = new Date('2027-01-01T05:00:00Z');       // 台灣已經跨年，太平洋時間還在 12 月
  t('月份以太平洋時間計算', b2.left() === MONTH_CAP - 1, b2.left());
  now = new Date('2027-01-01T09:00:00Z');
  t('跨月後重新計算', b2.left() === MONTH_CAP, b2.left());

  let seenDuring = -1;
  const f3 = file();
  await run({ bars: many(1), key: KEY, budget: new Budget(f3), log: quiet,
    fetchFn: async () => { seenDuring = JSON.parse(fs.readFileSync(f3, 'utf8')).calls; return reply([])(); } });
  t('送出前就先記帳', seenDuring === 1, seenDuring);

  const f4 = file();
  fs.writeFileSync(f4, '{壞掉');
  let threw = false;
  try { new Budget(f4); } catch (e) { threw = true; }
  t('用量紀錄壞掉時停下，不當成 0 次', threw);

  let limited = 0;
  await run({ bars: many(50), key: KEY, budget: new Budget(file()), limit: 7, log: quiet,
    fetchFn: async () => { limited++; return reply([])(); } });
  t('--limit 有效', limited === 7, limited);

  console.log('\n只存 ID');
  const ID = 'ChIJtest_0000000000000001';
  const bar = { name: '奉珠', city: '台中市', district: '西區', address: '台中市西區華美街316號', lat: 24.150363, lng: 120.658907 };
  const f5 = file();
  await run({ bars: [bar], key: KEY, budget: new Budget(f5), log: quiet,
    fetchFn: reply([place(ID, '奉珠', '403臺中市西區華美街316號', 24.15036, 120.6589)]) });
  t('存下地點 ID', bar.placeId === ID);
  t('沒有多出其他欄位', Object.keys(bar).join() === 'name,city,district,address,lat,lng,placeId', Object.keys(bar).join());
  t('用量紀錄沒有 Google 的內容', !/403|臺中|ChIJ/.test(fs.readFileSync(f5, 'utf8')));

  const closedBar = { name: '奉珠', city: '台中市', address: '台中市西區華美街316號' };
  const rc = await run({ bars: [closedBar], key: KEY, budget: new Budget(file()), log: quiet,
    fetchFn: reply([place(ID, '奉珠', '403臺中市西區華美街316號', 24.15, 120.65, 'CLOSED_PERMANENTLY')]) });
  t('歇業只列出來，不自動改資料', rc.closed.length === 1 && closedBar.status === undefined);

  console.log('\n出錯時');
  let tries = 0;
  const denied = await run({ bars: many(20), key: KEY, budget: new Budget(file()), log: quiet,
    fetchFn: async () => { tries++; return refuse(403, JSON.stringify({ error: { message: `bad key ${KEY}` } }))(); } });
  t('金鑰被拒絕就停', tries <= 4 && denied.stopped.includes('403'), `試了 ${tries} 次`);
  t('錯誤訊息不含金鑰', !denied.stopped.includes(KEY), denied.stopped);
  const f6 = file();
  const off = await run({ bars: many(20), key: KEY, budget: new Budget(f6), log: quiet, fetchFn: async () => { throw new Error('斷線'); } });
  t('連續斷線會停', off.stopped.includes('斷線') && off.sent < 20, off.sent);
  t('斷線的店下次會再查', Object.keys(JSON.parse(fs.readFileSync(f6, 'utf8')).checked).length === 0);

  console.log('\n貼上金鑰');
  const FAKE = 'fake_key-for_test_only_0123456789abcdefg';
  const ok = raw => cleanKey(raw) === FAKE && keyProblem(cleanKey(raw)) === null;
  t('直接貼上', ok(FAKE));
  t('前後有空白或換行', ok(`  ${FAKE}\r\n`));
  t('夾帶終端機的貼上控制碼', ok(`\x1b[200~${FAKE}\x1b[201~`));
  t('外面包著引號', ok(`"${FAKE}"`));
  t('只收到 Ctrl+V 按鍵代碼時提示改用右鍵', keyProblem(cleanKey('\x16')).includes('右鍵'));
  t('沒複製完整時說明收到幾個字', keyProblem(FAKE.slice(0, 12)).includes('12'));
  t('錯誤訊息不含輸入的內容', !keyProblem(FAKE.slice(0, 12)).includes('fake') && !keyProblem(`${FAKE}/x`).includes('fake'));

  console.log('\n不配錯店');
  const saru = { name: 'Central Park by Saru', city: '台北市', district: '大安區', address: '台北市大安區四維路14巷7號1樓', lat: 25.036948, lng: 121.547709 };
  t('店名後面多了宣傳字', matches(saru, place('x', 'Central Park by Saru | WINE Bar |酒吧', '106臺北市大安區德安里四維路14巷7號1樓', 25.03695, 121.54771)));
  t('同門牌的另一間店', !matches({ ...saru, name: 'pm wine to chill' }, place('x', 'Central Park by Saru | WINE Bar', '106臺北市大安區四維路14巷7號1樓', 25.03695, 121.54771)));
  const rong = { name: '容燒居酒屋 北屯文心二店', city: '台中市', district: '北屯區', address: '台中市北屯區文心路四段504之1號' };
  t('同品牌的另一間分店', !matches(rong, place('x', '容燒居酒屋-北屯南興店', '406臺中市北屯區舊社里南興路707號', 24.18, 120.71)));
  t('同名但在別的縣市', !matches({ name: '啤咖酒', city: '基隆市', address: '基隆市仁愛區孝一路23巷3弄5號' }, place('x', '啤 咖 酒', '261宜蘭縣頭城鎮和平東路37號', 24.8586, 121.8255)));
  t('門牌「之」與「-」視為相同', matches({ name: '港町十三番地 雙十店', city: '台中市', district: '北區', address: '台中市北區雙十路二段223之1號' }, place('x', '港町十三番地-雙十店', '404臺中市北區雙十路二段223-1號', 24.158, 120.691)));
  t('巷號不同就不算同門牌', !matches({ name: '小酌', city: '台南市', address: '台南市東區林森路二段59號' }, place('x', '小酌居', '701臺南市東區林森路二段10巷59號', 22.98, 120.22)));
  const akira = { name: '晃', city: '台北市', district: '大安區', address: '台北市大安區信義路四段378巷11號1樓' };
  t('單字店名，同門牌', matches(akira, place('x', '晃 Akira', '106臺北市大安區通化里信義路四段378巷11號1樓', 25.03, 121.55)));
  t('單字店名，門牌不同', !matches(akira, place('x', '晃 Akira', '106臺北市大安區通化里信義路四段380巷1號', 25.03, 121.55)));
  const hale = { name: 'HALEAKALA 夏威夷酒吧餐廳', city: '台北市', district: '信義區', address: '台北市信義區松仁路28號4樓' };
  t('同門牌不同樓層的另一間店', !matches(hale, place('x', 'HALEAKALA 美式漢堡', '110臺北市信義區興雅里松仁路28號B2', 25.03, 121.56)));
  t('38F 與 38樓 視為相同', matches({ name: '馬可波羅酒廊', city: '台北市', address: '台北市大安區敦化南路二段201號38F' }, place('x', '馬可波羅 Marco Polo', '10675臺北市大安區敦化南路二段201號38樓', 25.02, 121.54)));
  const yest = { name: '昨日 Yesterday Bar', city: '高雄市', district: '新興區', address: '高雄市新興區文橫一路25巷26號' };
  t('同門牌、店名開頭相同', matches(yest, place('x', '昨日 23:59', '800高雄市新興區玉衡里文橫一路25巷26號', 22.62, 120.31)));
  t('同門牌、店名不同', !matches(yest, place('x', '永遠幸福', '800高雄市新興區玉衡里文橫一路25巷26號', 22.62, 120.31)));
  const make = { name: 'Make Up Music Bar', city: '桃園市', district: '平鎮區', address: '桃園市平鎮區中原路141號' };
  t('地址是簡體', matches(make, place('x', 'Make Up Music Bar', '324桃园市平镇区新势里中原路141號', 24.95, 121.24)));
  const meet = { name: '遇見 Meet Bar', city: '金門縣', district: '金寧鄉', address: '金門縣金寧鄉環島北路一段369號1樓' };
  t('金門地址沒寫縣市', matches(meet, place('x', '遇見 Meet Bar', '892環島北路一段369號', 24.44, 118.33)));
  t('郵遞區號不是金門就不算', !matches(meet, place('x', '遇見 Meet Bar', '700環島北路一段369號', 24.44, 118.33)));
  t('地址用英文順序', matches({ name: '醉俠酒館', city: '高雄市', address: '高雄市前金區中華三路172號' }, place('x', '醉俠酒館 The Drunken Master', '號 No. 172, 中華三路前金區高雄市801', 22.63, 120.29)));
  t('第一筆不對時往下找', pick(saru, [place('a', '別家', '106臺北市大安區四維路1號', 25.03, 121.54), place('b', 'Central Park by Saru', '106臺北市大安區四維路14巷7號1樓', 25.03695, 121.54771)]).id === 'b');
  const hw = { name: '台11 Highway11', city: '台東縣', district: '東河鄉', address: '台東縣東河鄉都蘭村新東糖廠', lat: 22.87, lng: 121.22 };
  t('隔壁有名字相近的店時取最像的', pick(hw, [place('a', '台11開放工作室highway11 open studio', '959臺東縣東河鄉都蘭村69號', 22.87, 121.22), place('b', '台11 Highway11 Craft Beer', '959臺東縣東河鄉都蘭61號', 22.87, 121.22)]).id === 'b');
  t('都對不上就不存', pick(saru, [place('a', '別家', '106臺北市大安區四維路1號', 25.03, 121.54)]) === null);

  fs.rmSync(dir, { recursive: true, force: true });
  console.log(`\n通過 ${pass} 項，失敗 ${fail} 項`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error('測試執行中斷：', e); process.exit(1); });
