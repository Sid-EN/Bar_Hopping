# 資料維護工具

> 給**批次整理資料**的人看。只是改幾間店的話，用網頁上的表單比較快
> （見 [新增與修改店家](../docs/data-guide.md)）。
>
> 回到 [README](../README.md)

都在 repo 根目錄執行，需要 Node.js，不需要安裝套件。

| 指令 | 用途 | 網路 | 金鑰 |
|---|---|---|---|
| `node tools/report_missing.js` | 產生「還缺哪些欄位」的檢查表 `missing_fields.md` | 否 | 否 |
| `node tools/geocode.js` | 用 OpenStreetMap 補座標 | 是 | 否 |
| `node tools/geocode_retry.js` | 查無的店換幾種寫法再試 | 是 | 否 |
| `node tools/geocode_verify.js` | 找出並清掉配錯的座標（`--dry-run` 只列出） | 否 | 否 |
| `node tools/fetch_stations.js` | 重新產生捷運站資料 `stations.js` | 是 | 否 |
| `node tools/enrich.js` | 用 Google Places API 補評分、地址、時間、歇業狀態 | 是 | **要** |

共用模組：`data_io.js`（讀寫 `data.js`）、`geo_match.js`（判斷座標有沒有配對到正確的店）。

## 座標怎麼確保沒標錯

Nominatim 查店名常會配到別的地方（Kitty Taipei → Hello Kitty 餐廳），
查路名會配到隔壁區的同名路。所以每筆結果都要核對**縣市、行政區，以及店名或路名**，
對不上就當作查無。標錯位置比沒有位置更糟。

人工確認過的座標直接寫在 `data.js`，不會出現在 `geocode_cache.json`，工具也不會動它。

## enrich.js：用 Google 官方資料補齊

> **使用前先看這段。** Google 的
> [Places API 政策](https://developers.google.com/maps/documentation/places/web-service/policies)
> 不允許把查到的內容存起來或重新發布，只有地點 ID 可以長期保存，經緯度最多 30 天
> （2026-12 查閱）。這支工具會把評分、電話、營業時間寫進公開的 `data.js`，與這項規定衝突，
> 所以目前沒有用它更新資料。要補電話和營業時間，請用觀光署開放資料、店家官方頁或自己打電話問。

### 取得 API 金鑰（約 5 分鐘）

1. 到 https://console.cloud.google.com/ 建立一個專案
2. 左側「API 和服務」→「程式庫」→ 搜尋 **Places API (New)** → 啟用
3. 「憑證」→「建立憑證」→ API 金鑰 → 複製
4. （建議）點該金鑰 →「API 限制」只勾 Places API (New)，避免金鑰外流被濫用

### 費用

這支工具會要評分等欄位，依 Google 的
[定價表](https://developers.google.com/maps/billing-and-pricing/pricing)屬於 Text Search Enterprise 以上的等級，
每月免費 1,000 次，超過後每 1,000 次 35 美元起（2026-12 查詢，以官方頁面為準）。

店家已經超過 4,300 間，**一次全查會超過免費額度**，所以工具會分批：
每次最多查 500 間，查過的存在快取，下次接著查。每月跑兩次以內就不會超過免費額度。

### 使用

```bash
export GOOGLE_MAPS_API_KEY=你的金鑰   # 或存成 tools/.api_key（已列入 .gitignore）

node tools/enrich.js --dry-run       # 先試跑：只抓資料、產生報告，不動 data.js
node tools/enrich.js                 # 正式跑：抓完後寫回 data.js
node tools/enrich.js --limit=200     # 這次最多查 200 間
node tools/enrich.js --from-cache    # 用既有快取重建 data.js，不呼叫 API
node tools/enrich.js --refresh       # 重抓超過 30 天的資料（想更新評分、檢查歇業時用）
```

跑完看 `tools/enrich_report.md`，裡面會列出需要你人工判斷的部分：

- 查無 Google 商家的店
- 已歇業／暫停營業的店（網頁上會自動標成灰色並掛「⚠️ 已永久歇業」）
- 店名或縣市對不起來的店（附 Google 地圖連結）。這些**不會**寫進 `data.js`，以免蓋成別家店的資料

原始回應會存在 `tools/places_cache.json`，邊抓邊存，中斷不會白跑。
想單獨重抓某幾間，把快取裡對應的項目刪掉再跑一次即可。

### 不會被覆蓋的欄位

你自己整理的內容一律保留，Google 不會蓋掉：
`note`（介紹與註記）、`awards`（獲獎）、`special`（私心推薦）、`style`（風格）、
`category`（店家類型）、`type`（酒類）、`purpose`（適合場合）、`budget`（自訂人均金額）
