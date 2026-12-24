# 開發說明

> 給**改程式**的人看。
>
> 回到 [README](../README.md)・需求規格見 [requirements.md](requirements.md)・資料工具見 [tools/README.md](../tools/README.md)

## 開始

```bash
npm install       # 只有測試需要 jsdom
npm test          # 資料校驗 + 功能測試 + PWA 檢查 + 地點 ID 工具
npm run validate  # 只跑資料校驗，不需要任何套件
```

需要 Node.js 22.22.2 以上（jsdom 的要求）。網站本身沒有建置步驟，
用任何靜態伺服器開 `index.html` 即可，例如 `npx serve`。

每次 push 與 PR 都會由 GitHub Actions 自動跑上述測試。

## 檔案結構

```
index.html      畫面骨架與樣式
app.js          應用邏輯（篩選、排序、地圖、路線、酒單、營業時間解析、寫回 repo）
data.js         店家資料庫 ← 正式資料都在這，網頁上的新增/編輯最後也是寫進這個檔
stations.js     全台捷運／輕軌車站座標（自動產生，勿手改）
manifest.json   PWA 設定
sw.js           Service Worker（離線快取）
icons/          應用程式圖示
tests/          測試（npm test）
tools/          資料維護工具（見 tools/README.md）
docs/           說明文件
```

`my-list.json` 只有在你用過「☁️ 同步到 GitHub」之後才會出現，內容是個人酒單。

`app.js` 開頭有幾個可以直接調整的常數：

| 常數 | 用途 |
|---|---|
| `GH_DEFAULT_REPO` | 預設要寫回哪個 repo |
| `MAX_ROUTE` | 今晚路線最多幾攤（目前 8） |
| `STAY_MINUTES` / `WALK_KMH` | 路線時間推算用的每攤停留時間與步行速度 |

`data.js` 開頭的 `PRICE_TIERS` 是價位級距對應的實際金額。

## 改版時要記得

1. `sw.js` 的 `VERSION` 加一，否則已安裝的人會繼續用舊快取
2. `package.json` 的 `version` 與 `CHANGELOG.md` 一起更新（版本規則寫在 CHANGELOG 開頭）
3. 大版本與小版本才打 git tag；單純增修幾間店不另立版本
4. 新增 `data.js` 欄位時，`app.js` 的 `BAR_KEYS`、`tools/data_io.js` 的 `KEY_ORDER`、
   `tests/validate-data.js` 的 `KNOWN_KEYS` 三處都要加

## 捷運站資料

`stations.js` 是全台捷運／輕軌車站座標，由 `tools/fetch_stations.js` 從
OpenStreetMap（Overpass API）產生，**不要手動編輯**，新路線通車時重跑腳本即可：

```bash
node tools/fetch_stations.js
```

不需要金鑰、沒有額度限制，授權為 ODbL，與地圖圖磚同源。目前收錄 273 站。

**刻意排除**桃園機場的 Skytrain——那是航廈之間的接駁電車，留著只會讓
「最近的站」在機場一帶給出無用的答案。台鐵與高鐵也沒有納入：站距大、班次疏，
跟「走路過去續攤」的情境不合。

實際覆蓋（2026-12-24，4,255 間有座標的店）：

| 縣市 | 有座標 | 1.2 km 內有站 | 500 m 內 |
|---|---|---|---|
| 台北市 | 1185 | 1168（99%） | 859 |
| 高雄市 | 546 | 496（91%） | 321 |
| 台中市 | 536 | 198（37%） | 69 |
| 新北市 | 465 | 395（85%） | 253 |
| 台南市 | 348 | 0 | 0 |
| 桃園市 | 308 | 111（36%） | 58 |

台南、新竹、嘉義是 0 —— 這些城市沒有捷運，不是資料漏了。

超過 1.2 公里就不顯示：走路 15 分鐘以上的話，「最近的捷運站」已經不影響
你要不要去，寫出來只是雜訊。

## 卡片為什麼要分頁

清單一次只把一頁的酒吧放進畫面，每頁筆數可以自己選 10／30／50／100
（`app.js` 的 `PAGE_SIZES` / `paintCards()` / `goToPage()`）。

原本是一次塞完整份清單。資料量小的時候沒問題，到兩千間之後實測：

| 每頁筆數 | 改一次篩選條件 | DOM 節點數 |
|---|---|---|
| 10 | 3.6 ms | 159 |
| 30 | 8.0 ms | 453 |
| 50（預設） | 10.3 ms | 760 |
| 100 | 21.1 ms | 1,533 |
| **一次全塞（改版前）** | **526 ms** | **33,337** |

瓶頸不在產生 HTML（全部 2000 張只要約 11 毫秒），而在瀏覽器要把三萬多個節點
解析、排版、繪製出來。而且每改一次篩選、每打一個字都要整份重來，操作就明顯卡頓。

搭配的幾個細節：

- **每頁筆數存在 `barbible.pagesize`**，跟收藏／打卡的 store 分開——
  它是顯示偏好，不是個人資料，不該跟著同步到 repo。
- **換每頁筆數時停在原本看的那一筆附近**，不會被丟回第一頁。
- **搜尋框 debounce 180 毫秒**，打字時不會每個字母都觸發一次全清單篩選。
  下拉選單不需要，改一次就重畫一次即可。
- **每分鐘刷新營業狀態時用 `update(false)`**，保留目前頁碼；
  若照一般流程重置，正在看第 12 頁的人會被丟回第 1 頁。
- **頁碼按鈕會摺疊**成 `1 … 11 12 13 … 41`，不然兩千間會排出四十顆按鈕。

地圖模式仍然拿完整的篩選結果（`lastFiltered`），由 markercluster 自己做叢集，
不受分頁影響。

### 測試的記憶體用量

功能測試會開二十幾個 jsdom，每個都載入完整的 `data.js` 並把所有酒吧渲染成卡片。
資料量到上千間之後，這件事對記憶體變得敏感，所以測試裡做了三件事：

1. **每個測試區塊各自包在 async function 內** —— 區塊結束後區域變數才會脫離作用域。
   （包在單一大的 async function 裡反而更糟：V8 會把 `await` 前後的區塊變數
   一起提升到該函式的 context，整份跑完前都不釋放。）
2. **`section()` 會關掉前一批 jsdom，讓出一次事件迴圈後再主動 GC** ——
   jsdom 的 `window.close()` 不是同步釋放，少了「讓出事件迴圈」這一步就收不掉。
   測試檔開頭會自己用 `--expose-gc` 重跑一次，所以直接 `node tests/app.test.js` 也一樣有效。
3. **內建記憶體守門測試** —— 斷言峰值堆積量低於「每間 1 MB」。
   正常約 0.45 MB/間；若上述機制失效會變成約 3.5 MB/間，會直接讓測試失敗。

peak 值每次執行結束都會印出來，方便觀察趨勢。

## 部署

已部署在 **https://sid-en.github.io/Bar_Hopping/**，每次推上 `main` 由
`.github/workflows/pages.yml` 自動更新。

PWA 的離線功能需要 https 網址才會生效，用 `file://` 直接開檔案不會註冊 Service Worker。
