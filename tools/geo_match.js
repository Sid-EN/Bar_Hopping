/**
 * 判斷 Nominatim 回傳的地點是不是真的對應到某間店（geocode*.js 共用）。
 *
 * 只核對縣市不夠：同一個縣市裡叫「中正路」的有好幾條，用店名去查更常配到
 * 不相干的地方（Kitty Taipei → Hello Kitty 餐廳、隧道 → 關渡隧道）。
 * 標錯位置會害人白跑一趟，比沒有位置更糟，所以對不上一律視為查無。
 */

// 縣市別名（台/臺 兩種寫法都要認；舊制的新竹、嘉義縣市在 OSM 上偶爾會混用）
const CITY_ALIAS = {
  '新竹縣': ['新竹縣', '新竹市'], '嘉義縣': ['嘉義縣', '嘉義市']
};

// 統一寫法：全形轉半形、臺→台、阿拉伯數字的段→國字，以及路名常見的異體字
const norm = s => String(s || '').normalize('NFKC')
  .replace(/臺/g, '台').replace(/裡/g, '里').replace(/恒/g, '恆').replace(/崁/g, '嵌')
  .replace(/\s+/g, '')
  .replace(/([1-9])段/g, (_, d) => '一二三四五六七八九'[d - 1] + '段');

// 從地址取出路名：「台北市大安區信義路四段1號」→「信義路」
function roadOf(address) {
  const a = norm(address).replace(/^\d{3,6}/, '').replace(/^.{2}[市縣]/, '')
    .replace(/^.{1,3}[區鄉鎮市]/, '').replace(/^[^路街]{1,3}[里村](?:\d+鄰)?(?=.*[路街道])/, '');
  const m = a.match(/^(.+?(?:大道|路|街))/);
  return m ? m[1] : null;
}

// 店名裡夠有辨識度的片段；bar、酒吧這種通用字不算
const GENERIC = /^(the|bar|bistro|cafe|coffee|kitchen|restaurant|lounge|taipei|taichung|tainan|kaohsiung|pub|club|house|酒吧|餐酒館|居酒屋|酒館|小酒館|串燒|台北|台中|台南|高雄)$/i;
const words = s => (String(s).normalize('NFKC').toLowerCase()
  .match(/[a-z0-9][a-z0-9.'&-]*|[\u4e00-\u9fff]+/g) || [])
  .map(t => t.replace(/(酒吧|餐酒館|居酒屋|小酒館|酒館)$/, '') || t).filter(t => !GENERIC.test(t));

// 地點名稱（回傳地址的第一段）就是這間店嗎？除了要包含店名，店名還得佔地點名稱
// 的一半以上，否則 Kitty Taipei 會被當成 Hello Kitty Sweets Restaurant。
function isSamePlace(name, matched) {
  const place = words(matched.split(/,\s*/)[0]).join('');
  const hit = words(name).filter(t => t.length >= 2 && place.includes(t)).join('');
  return hit.length > 0 && hit.length * 2 >= place.length;
}

/**
 * @returns {null|string} null 代表吻合；字串是不吻合的原因
 */
function mismatch(bar, matched) {
  if (!matched) return '沒有回傳地點';
  const parts = matched.split(/,\s*/).map(norm);
  const cities = (CITY_ALIAS[bar.city] || [bar.city]).map(norm);
  if (!cities.some(c => parts.includes(c))) return '縣市不符';
  if (bar.district && !parts.includes(norm(bar.district))) return '行政區不符';
  if (isSamePlace(bar.name, matched)) return null;
  const road = bar.address && roadOf(bar.address);
  if (!road) return '店名不符';                      // 沒有路名可對，店名又不像，就別猜
  return norm(matched).includes(road) ? null : '路名不符';
}

module.exports = { mismatch, roadOf, isSamePlace, norm, words };
