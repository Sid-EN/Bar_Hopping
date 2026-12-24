# 資料來源與查證紀錄

> 給**想知道資料從哪來、可不可信**的人看。
>
> 回到 [README](../README.md)・怎麼新增店家見 [data-guide.md](data-guide.md)

## 查證原則

1. 店名、地址、類別以 **Google 地圖**為準。稅籍登記的是商號，常常跟招牌不同，只拿來輔助判斷行政區
2. Google 地圖標示「永久歇業」或「暫時關閉」的不收
3. 查不到的欄位（電話、營業時間、價位…）留空，不推測
4. 行政區用座標反查 OpenStreetMap 確認，不靠路名猜。
   同名的路很多，例如「中正路 2-2 號」在桃園好幾個區都有
5. 不轉載 Google 或媒體的評論內容

| 來源 | 用途 |
|---|---|
| Google 地圖 | 是否營業、店名、地址、位置 |
| [OpenStreetMap](https://www.openstreetmap.org/copyright)（ODbL） | 座標、行政區、捷運站、地圖圖磚 |
| [觀光署餐飲開放資料](https://data.gov.tw/dataset/7779) | 店名、電話、營業時間 |
| [全國營業（稅籍）登記資料](https://data.gov.tw/dataset/9400) | 輔助確認門牌是否有營業登記 |
| 店家與活動官方頁、媒體報導 | 補電話與營業時間、找新店 |

## 待查清單

下面這些**還沒有定論**，知道的人歡迎直接改資料或開 issue。

- **九號咖啡 麥田現釀啤酒**（宜蘭礁溪鄉）：地圖上只有「第九號咖啡館」，標示暫時關閉、沒有門牌，
  無法確定是不是同一間，先保留

**地圖上的地址和我們的不同，可能搬家或門牌有誤**

無 Wu (Nothingness)、Mingle Bar & Bistro、Range 鐵板精肉餐酒館、金色三麥 大直店、狗一下居食酒屋 西門店、
聚樂町日式居酒屋、時時jiji爐端燒居酒屋（台北市），晨時 MorningTimeBar、La Birreria by TurningTable 荖酒館、
蘆洲士林串燒（新北市）

**門牌相同，但地圖上的店名不同，可能改名或換了店**

Bar MOSAIC、Yoh 曜日義式餐酒館、JS Cafe & Bistro、負壹 -1、ROOM by Le Kief、HALEAKALA 夏威夷酒吧餐廳（台北市），
BinB書䏱 Bar in Book、微光 Moonlit、棲木商行 ChillMoon（新北市），BZ corner 私房音樂餐酒館（基隆市），
Adam Quy、流氣串燒居酒屋（桃園市），Black7 Sake Bar（新竹縣），Now.鬧 逢甲餐酒館、捌零捌國際洋行の居酒居（台中市），
酒精案內所 AIC BAR & Cafe、福島串燒（台南市），王拓串燒壽司屋（高雄市），翠安儂甜點餐酒館（台東縣）

**地圖上沒有單獨的地點**

- 飯店裡的酒吧：canteenM Bar、The Terrace 大廳酒吧 寒舍艾麗（台北市），The Bar 瓏山林台北中和飯店（新北市）
- 用店名加地址找不到：Roof．屋頂（高雄市）
- 試營運（台北市）：要用「重本書店」才找得到

**門牌相同，但分開登錄**

這幾組是不同的店名，不合併：

- 綠門老酒吧／Green Door（台北市）
- 花酒蔵餐酒館／花酒藏（台北市）
- 小黃門／The Little Yellow Door 小黃門（台南市）
- V&J Bistro 音樂餐酒館／夏夜音樂餐酒館 Music Bar（高雄市，地圖上是兩間，都標示營業中）

**查過但沒有收錄**

- 永久歇業：不染（新竹市）、首波里和風洋食餐酒館（苗栗市）、離岸流 Outside（恆春）、
  野海子 WILD KID BAR（恆春）、鳶尾花與壹井吧（台南市）、瑪黑餐酒 敦南店（台北市）
- 暫時關閉：IKOU 伊口居酒屋、Roxy's（斗六）、甲紅居酒屋 恆春店、Wave Bar 冰郎（小琉球）、
  雷門酒場、W-Z 蝦窟（台東市）
- 資料不足：17小酌（嘉義市，地圖上有兩個地址）、LOVELAND（台東市，地圖上找不到）

## v3.12.0 之後的更動（2026-12-24）

### 合併的 6 組

在 Google 地圖上對到同一個地點。店名差異大的寫進備註，仍搜尋得到：

- Bar ansleep Taipei ← Bar ansleep（台北市）
- 桃花源 ← Bar THY（台北市）
- 半路餐酒 ← Bar Halfway There 半路酒吧（台北市）
- Chance Bar 勸世吧 ← 無心戒酒互助會 成都分會（台北市）
- Learn Bar 學吧 ← Learn Bar 學吧精釀（台北市）。行政區更正為中正區；
  兩筆的營業時間不同，地圖上週一有營業，所以拿掉「週一休」
- Happydaze Bar 嘿黛絲酒吧 ← 快樂白沙酒吧（屏東縣）。地圖上搜尋舊店名會跳到新店名，所以改用新店名

## v3.12.0（2026-12-24）的更動

### 地點 ID

用 Google Places API 查出 4,172 間店的地點 ID，存進 `placeId`。只存 ID，不存 Google 的店名、地址等內容。

- 店名和門牌都對得上，或店名幾乎相同而且距離在 300 公尺內，才由程式存入
- 寫法差比較多的配對逐一看過；其中 34 間程式對不上，看過店名與門牌後另外指定
- 存好之後再查一次，看它是不是 Google 的第一個結果

**改標歇業的 8 間**（API 標示後，再到地圖上確認）：

- 永久歇業：醉好 Another Round、魯蛋茶酒館（台北市），夏の酌居酒屋、Crazy bar（高雄市），
  SANMUDONG 三木洞韓式餐酒館（台東縣）
- 暫時關閉：MAD:MEN 面麵酒屋、野草居食屋、小天使精釀啤酒餐廳（台北市）

### 待查的 96 間全部複查

v3.11.0 留下的待查店家，逐間用「店名＋縣市」在 Google 地圖上查，找不到的再換店名寫法或加上門牌重查。

- **移除 82 間**：店名找不到，或門牌已經是別家店
- **留下 14 間**：
  - 還在營業：ISMAN 男士情報局、臺虎精釀啜飲室 台中、sōzai by LayLow（地圖上叫 Sozai Taichung）、
    Jazz 音樂酒吧（地圖上叫 爵士鋼琴酒吧）、台11 Highway11、夜月 酒食、天神串燒
  - 還在營業，更正門牌：屋物清酒、昨日 Yesterday Bar（地圖上叫 昨日 23:59）、無畏 Woo Way Cafe
  - 門牌相同、店名換了，改用新店名：Bo Bar & 鏢吧 → Meet bar & 鏢吧、Eyes Drinks → 注目 Tranity。
    舊的營業時間不確定還準不準，先拿掉
  - 永久歇業：馬酒屋
  - 還沒有定論：九號咖啡 麥田現釀啤酒
- 舞鶴村 居酒屋（台北市）不在待查名單裡，複查時發現地圖標示暫時關閉，一併更新
- 「臺虎臺中」與「臺虎精釀啜飲室 台中」是同一間店登錄兩次，合併成一筆

移除的 82 間：

- 基隆市：享喝吧、啤咖酒
- 台北市：容燒居酒屋 松山加盟店、飲酒廊 Drink Corridor、鶏の料理専門 大地、LOkey Taipei、午后，日光 Afternoon Delight、pm wine to chill、大阪燒肉雙子 Futago 林森店、ParkSide、Beehive by Origin、大穀居酒屋、HP-Herbal Prescription 花草處方籤、Barber's Select 紳室商號、烤串兒 Barbecue & Bar、一鷺炭火燒鳥工房、遊樂嘻窟居酒屋、掌門精釀啤酒餐廳 台北大巨蛋店、鯉魚樂樂、Healer治癒酒吧、貳玖道場串燒
- 新北市：和本津居酒屋、貳五八串燒、舞鶴居酒食、赫炙串燒、築月 居酒餐屋、呷霸串燒、串燒吧!火鳥、愛好人串燒酒場、春吉串燒烤肉、鳩澤郎居酒屋
- 桃園市：躲迷藏主題廚房、睦月 むつき 食事町日式居酒屋
- 台中市：木庵食事處 日式居酒屋、武將日式食堂、容燒居酒屋 北屯文心二店、森川丼丼 梅亭橫町、酒戰場大阪燒、Somm Juice 索瑪莉亞、Lazy Bar 累了吧、Kohakushin 琥珀心、宜妹碳烤 漢口店、猛 海鮮燒烤番屋、77's Bistro&bar、布娜飛比利時啤酒餐廳 台中店、咋樣 Wassup、日魂手作料理
- 雲林縣：拽貓、Lin Bar
- 嘉義市：孜然烤肉
- 台南市：LOOK CAFE&BAR、根うなぎ串居酒屋、大手燒 海安店、New MALIBU Bar 馬里布一店、鯨吞燒、繭小料理、關於一杯調酒、Rio Loco Bistro 瘋狂小河餐酒館、聚樂炭燒居酒屋、朝酒碗舞
- 高雄市：浪人酒造、If You 若你餐酒館、日本再生酒場 高雄富民店、酒吞居酒屋、MiNi Bar、Join Tavern 餐酒館、T³ Bistro 沉浸餐酒館、Old.Trick 佬掉牙商行、癮吧 Inn bistro、Iners bistro & hair、EPA Studio 料理日常、ヒゲMao HigeMao 日本焼酎Bar、水管餐酒館 pipe bistro、伙房燒烤 楠梓樂群店、弄爹洋行 和酒バー
- 屏東縣：如煙人文餐酒館、一究居酒屋 鳥の串燒き
- 宜蘭縣：金麻吉熱炒居酒屋
- 花蓮縣：奉珠吧、1709音樂吧
- 台東縣：Bar Cynic 吧蟲、深夜故事。長濱

### 新增 6 間

都是複查時看到、地圖上標示營業中而還沒收錄的店：

| 店家 | 縣市 | 說明 |
|---|---|---|
| 啤咖酒 | 宜蘭縣 | 從基隆孝一路搬到頭城 |
| 奉珠 | 台中市 | 從花蓮吉安搬到台中西區，原名奉珠吧 |
| 深夜故事餐酒館 | 花蓮縣 | 從台東長濱搬到玉里，原名深夜故事。長濱 |
| Enso Shisha Bar + Cafe | 台北市 | 開在 LOkey Taipei 的原址 |
| Central Park by Saru | 台北市 | 開在 pm wine to chill 的原址 |
| 衫樽串燒居酒屋 台南海安店 | 台南市 | 開在 大手燒 海安店 的原址 |

前三間的搬家依據：地圖上是同一筆店家資料，還留著舊址時期的評論，地址已經改成新的。

### 用觀光署開放資料補電話與營業時間

[觀光署餐飲開放資料](https://data.gov.tw/dataset/7779)（2026-12-22 的版本）有 4,644 間餐飲業者，
**沒有台北市的資料**，新北市只有 41 間，酒吧也很少。店名與門牌都對得上、內容也和地圖一致的有 16 間：

| 店家 | 縣市 | 補上或更正的欄位 |
|---|---|---|
| 擇食居酒屋 | 基隆市 | 電話、營業時間 |
| 小樽食堂 基隆 | 基隆市 | 電話、營業時間 |
| Appare 串酒場 | 新竹縣 | 電話 |
| 私嚐居酒屋 竹北光明店 | 新竹縣 | 電話 |
| 歡聚堂串燒 精釀啤酒 | 新竹縣 | 電話 |
| 酒酷Jo Ku餐廳 | 苗栗縣 | 電話 |
| MITAKA 3e CAFE | 台中市 | 電話 |
| 港町十三番地 雙十店 | 台中市 | 電話 |
| 串串 串燒食事居酒 | 台中市 | 電話 |
| 月嶼 Moon Isle Bar | 南投縣 | 電話、營業時間 |
| 三輪仔串燒 酒戶 | 雲林縣 | 電話、營業時間 |
| 後院 houyuan | 雲林縣 | 營業時間 |
| 小方舟串燒酒場 | 台南市 | 電話 |
| Cafe Copita | 花蓮縣 | 電話 |
| 藍洞咖啡廳．餐酒館 Apatite | 澎湖縣 | 電話 |
| 飲就飲串串燒烤BAR | 連江縣 | 電話 |

和地圖不一致、格式有錯或是 2022 年舊資料的沒有採用：Sötinn 滴所、單行道咖啡x酒吧、Krump 野礦酒吧、Nick Bar、
Bark 露天茶飲酒吧 台南海安店、舞鶴燒烤舖的電話，以及 Sötinn 滴所、飲就飲串串燒烤BAR 的營業時間。

## v3.11.0（2026-12-24）的更動

雙北以外的原有店家共 1,534 間，用「店名＋縣市」在 Google 地圖上逐間查，查到 1,501 間，
剩下 33 間已在後續複查完（見上一節）。

### 標為歇業的 74 間

- 永久歇業（52，其中 4 間同時在下面的合併或移除名單裡）
  - 桃園市：醉生夢室、船饕大漁居酒屋、品炭焼き
  - 新竹市：Bar Resurf、名古屋料亭 經國店
  - 苗栗縣：D&F 音樂餐廳
  - 台中市：Bar Saito 齋藤、Bar 明治、舟舟 Bar Boat、Matches、Chill Play 去憂不累、Puzzle-Cuisine、Tipsy room 酉浥室、那晚 餐酒館、Quizas Bistrot、薩克森比利時餐酒館旗艦店、美滿小料理、日月水台、月見藏 和食割烹、御三家 備長炭串料理、海酒食堂、孃家串燒店、薩克森餐酒館 Sachsen Beer Bar、喬克船長 Captain Joker、舟舟酒館 Bar Boat
  - 嘉義市：短褲餐廳 tekhoo 餐酒生活
  - 台南市：Horno 澋酐、酌 二次會、愛夏子 海安店
  - 高雄市：Marc L³、三千 - Atman Space、行者酒吧 The Walkers、一點 · 空間 Bar、MADKER 美德客音樂餐酒館、Bar Horoyoi 穂露夜井、九度空間 9° Lounge Bar、Recall bistro、WASA Café & Sake、翔 SHOU 居酒屋、參良居酒屋、這間串燒 農16店、Natsu 那觶酒場、鷺足 sagiashi 關東煮天婦羅專門店、我們家酒場、五味藏 酒肴屋
  - 屏東縣：MOJITO在墾丁、WOOKT 窩墾丁 BARISTRO、筑安心串燒居酒屋
  - 宜蘭縣：75號行動吧、人生百味串燒居酒屋
  - 台東縣：吧東 Bar tung
  - 澎湖縣：1818 餐酒館 Bistro
- 暫時關閉（22）
  - 桃園市：Discharge 初
  - 新竹市：極賀燒肉專賣bar
  - 新竹縣：歡聚堂串燒 精釀啤酒
  - 台中市：MORR BAR、AZU Restaurant & Bar 酒精治療所、灣茶 Tea House & Bar、№ Future、Blue fox、百饕居酒屋
  - 彰化縣：Paul Bar 保羅餐酒館
  - 嘉義市：聰明吧
  - 高雄市：上善若水 Goodness Bistro、Cijin Sunset Bar 旗津沙灘吧、懶廬 lǎn lú、黑平居酒屋
  - 屏東縣：Long Chill Bar
  - 花蓮縣：牧羊人酒吧 Bar Shepherd、麥麥小酒館
  - 台東縣：寶桑吧（The Gaya Hotel）、不趕時間 brunch & Bar、不染、流浪‧綠境 OASIS

### 搬家的 9 間

地圖上同縣市只有一間同名的店，而且門牌不同，視為搬家：

- 叁匠居酒屋：中壢區中央西路二段120之5號 → 中壢區裕民街33號
- 十八兆居酒屋：桃園區民生路138號 → 桃園區中正路5號
- 90後餐酒館：北區文化街10號 → 中區自由路二段129-11號
- 養瀧酒藏居酒屋：南屯區文昌街355號 → 西屯區福雅路81號
- 鏡居酒屋：北斗鎮斗苑路一段32號 → 北斗鎮宮後街14號
- 沙x爆 水果茶調酒：中西區國華街二段214號對面 → 東區中華東路二段96巷42之1號
- 貓野嫩間食酌坊：中西區郡西路146號 → 中西區友愛街331巷20號
- 百樂門：三民區民族一路70號 → 新興區中山一路276號
- 啤酒瘋 Beer Bee：三民區博愛一路200號 → 三民區博愛一路258號

另有 17 間是門牌號碼有出入，改用地圖上的：老石上、Jess 161 beer bar、掌門精釀啤酒 台中勤美店、Sigma 西閣 餐酒館、港町十三番地 雙十店、神串串燒 精誠店、酌鳥串串、Cosby Saloon、The Sober Foodie 食上主義、壺川居酒屋、酒河豚、海洋微光 音樂Bar、鐵牛酒號、藏湘居酒屋、沙灘小酒館 beach bistro、林北烤好串燒居酒屋 礁溪店、酒窩 居酒屋。

### 移除的 36 間

v3.10.0 的待查清單裡，這次複查仍然找不到、門牌已經是別家店，或確認歇業的：

- 台北市：啜飲室 Landmark、Driftwood 漂流木、杯盃 PuiBui Cafe & Lounge、哎呦好味酒食、半杯 HALF CUP、Gato Bonheur Bar & Jazz Lounge、阿薄郎台式小酒館 三郎南西店、Jizzer 汲舍、MONO MONO、Zoom Inn、SELF Oasis 綠洲、LOADING TAIPEI 黑膠酒吧、醬串 日式串燒居酒屋、好朋友居酒屋、酒肉朋友串燒Bar 忠孝店、山手串物專門店、101 柏克金啤酒吧、ALcademy 酒學堂、Twilight、涓邸居酒屋、串鼓 串燒酒吧、紙醉金迷 RELAX TAIPEI
- 新北市：芳樂稷串燒居酒屋
- 桃園市：Bistro 121、玖迴餐酒吧、Mr.Q 炭火小酒館
- 台中市：Bar Celona 吧塞隆納、薩克森比利時餐酒館旗艦店、攪勤 Stirred
- 雲林縣：Moon Lounge 月廊天台酒吧
- 台南市：Horno 澋酐、歐野基屋台
- 高雄市：今日島 Today Island、腹閒 hiima、九度空間 9° Lounge Bar
- 花蓮縣：小串酒場 花蓮店

其中 4 間的門牌現在是 HALF-TIME Cafe & Bar、Gato Luna Cafe' Bar、阿薄郎薄皮餃子 南西店、攪拌寓所，
這 4 間目前沒有收錄。

**複查後仍在營業，所以留下的**：wake up bar、三藩市 Some Fun.、塩露、職人焼き鳥 Yakitori、
路易斯酒吧 Lewis Lounge Bar、酌 Zhuo Bar、橋下2.0 Restaurant & Bar、布望2.0餐酒館、老串角居酒屋 忠孝店。
「試營運」要用「重本書店」才找得到，也留下。

### 合併的 24 組

保留先登錄的那一筆（「覓到」例外，保留資料較完整的那筆），店名差異大的寫進備註，仍搜尋得到。
後 7 組是 v3.10.0 新增時重複收進來的：

- Bitter Burro Cocktail Bar ← Bitter Burro（台北市）
- 舟舟 Bar Boat ← 舟舟酒館 Bar Boat（台中市）
- 赤崁中藥行 ← 赤崁中藥行 Speakeasy Bar（台南市）
- 水晶廊 ← 水晶廊 Glass House（台南市）
- C Park by A Train ← C PARK Re:Creation by A Train（台北市）
- 銀座酒向 ← Ginza Sakoh 銀座酒向（台北市）
- 異塵 ← 異塵 CELLAR LOUNGE BAR（台北市）
- 澤山 ← Bar 澤山（台北市）
- 羊吧 ← 羊吧 Sheep Bar（台北市）
- DUO Taipei ← DUO Taipei Bar & Bistro（台北市）
- 路易奇洗衣公司 Luigi ← Luigi 路易奇洗衣公司（台北市）
- 小谷 ← BAR 小谷（台北市）
- 玉露 ← 玉露 YORU Bar&Bistro（台北市）
- 如詩 ← Poetry 如詩（台北市）
- 暖流 ← 暖流 WarmFlow（新北市）
- Swave 微浮酒吧 ← SWAVE BAR 微浮酒吧（澎湖縣）
- 覓到酒吧 圓山大飯店 ← 覓到by bar mood（台北市）
- 百樂門 ← 百樂門酒館（高雄市）
- 90後餐酒館 ← 90后餐酒館（台中市）
- 養瀧酒藏居酒屋 ← 養瀧酒藏居酒屋 西屯店（台中市）
- 岐門 keymem café and bar ← 岐門酒吧 KEY MEM（台南市）
- miso izakaya 美村店 ← miso izakaya 日式串燒居酒屋 美村店（台中市）
- Millie's Bistro 米莉餐酒館 ← 米莉餐酒 Millie's bistro（台南市）
- 一酒·點意 19.1 ← 一酒點意 美術館 1.91 BISTRO（高雄市）

合併時兩筆的營業時間不同、還沒查證的有：C Park by A Train、暖流、Swave 微浮酒吧，先沿用原本那筆。

## v3.10.0（2026-12-22）的新增與更動

全部在 Google 地圖上逐區搜尋「酒吧」「餐酒館」「居酒屋」取得：雙北、桃園、台中、台南、高雄逐個行政區搜，
其他縣市只搜主要市鎮。收錄條件：地圖上沒有標示歇業或暫停營業、至少 15 則評論、
類別或店名屬於酒吧／餐酒館／居酒屋。以 KTV、便當、酒類零售、外燴為主的店不收。

**還沒做到的**：鄉鎮地區沒有逐一搜尋。雙北以外的原有店家在 v3.11.0 補查。

### 新增的 1,979 間

**台北市（592）**：Posino Taipei、TONIC TAIPEI Bar & Café、Book ing 東區酒吧、Port Bar/Cafe、Neverland Bar、The House Taipei 屋內、Barcade Taiwan、bar clique、88P Lounge & Live Piano、LIT Taipei、Santé Lounge & Bar、弎弎川酒 Sansan Bistro、九鳥私館 9 BIRDS BISTRO、梟夜、nul Taipei 歐陸餐廳小酒館、台SOPAR餐酒館、Nomade Taipei 諾瑪餐酒館、Pan House Wine & Bistro、竹村居酒屋 大安店、GUGU Yakitori 居酒屋、火燒鳥日式居酒屋 大安店、醇居酒屋 大安店、南魂 串燒·酒場SoUtH sOuL、一期一會串燒、一杯起 鐵板×串燒、連居酒屋 日本名門酒會、UNCLE RAY 串燒・牛飲・咖喱、矛木居酒屋、男塾本陣夜食酒場、醇酔じゅんすい、犬犬家、四貝串燒 光復店、ICHI Japanese Cuisine & Bar、人間關係串燒酒場、The Open Door、Mingle Bar&Bistro 中山店、酒點見Talking bar、Bar Seed Taipei、寂合Bar lonely x lonely、Bar Freedom、Golden Nights Talking Bar、TribeNight Talking Bar、釂 JIAO Taipei、Bar斗宅、酒宮閣BAR、Bar Echo、SOBAR 說吧、Bar Vintage、Leone Restaurant & Bar、WOW Bistro 旺.慢食餐酒館 中山店、Secret Bistro 秘密小酒館、月朋餐酒館 Qiljas Bistro、赤雞人間餐酒館 CHIJI SPACE Bistro、First One Bistro 佛斯特旺餐酒館、Vagus 餐酒館 Lounge、MJ 餐酒館、河狸餐酒館 Belvoir、犟餐酒館、K.K. 餐酒館、ADDICT 沉癮餐酒館、火月 F.M. Cafe & Bistro、Graft 接木酒食、Faded Fantasy Cafe Bistro、1516 Bistro、Maya Bistro、七転八起 居酒屋、夜語居酒屋 YORU、鷲 炎鹽串燒居酒屋、秋乂私炭火居酒屋、Kumo 雲くも居酒屋 雙連店、澤次郎居酒屋、畊居酒屋、八鉄居酒屋、回憶橫丁居酒屋、酒小路居酒屋、一鷺串燒居酒屋 松江本店、安鳥居酒屋 民生店、天龍國酒場 TIAN LONG GUO、鳶園居酒屋、Kumo 雲くも居酒屋 中山二店、晃 Akira 居酒屋 條通店、Otherside Taipei、交易吧 Just Exchange Bar、Escape Bar、Find Alley、Frontline Bar & Restaurant、BAR24、So Tipsy、綠洲信義 The Oasis Tavern Xinyi、討酒吧 Tao Jiu Bar、no.MORE、Reset Shisha Lounge、渣男 信義六張犁、LUANA、Barcode、去憂餐酒館 Chill Bistro & Bar、隱世餐酒館、來吧、IMAGE INHOUSE、Rainma 早午餐 餐酒館、Hërs biströ 她/的餐酒、CHICKEN BAR by WEEKEND、醉胖居酒屋Izakaya、夜問永春居酒屋、二次会 NIJIKAI、三旬、妥やすらか 居酒屋、島鮗町、焞料理屋、Delulu Bar & Bistro、Chinatown Taipei、Enjoy Matheson Bar享受洋行、Waaaa、TimeBeer Bar 精釀專賣、BAR MOUNCEAN 山海、Tipsy Dragon Bar、派對走掉 PartyExit Beer Shop、Riff Bar Live Jazz & Music、MayBE Music Bar、CURVA 13 CAFÉ、Incoming bar、啜 SUSURU、Wonder bar、晝 Clos & Cru Wine Bar、JOKER Bar & Bistro、Midway、Cloud Shisha Bar、China Pa 中國父、115小酒館、MRT bistro、禾多餐酒館 小巨蛋店、Decade Bistro、青樓中式餐酒館、莫乎小酒館、Long Island 長島小酒館、西班牙小酒館、RORA. Bistro、隱炭日式炭火餐酒Izakaya、拉撒咪呀居酒屋、魚菜居酒屋、人生百味串燒居酒屋 松菸店、燔之亭 燒肉場、考山路 人生好苦之泰居酒、嘻嘻 XIXI TAIPEI、Bar No Filter、燕子愛紅酒Yan's Wine、Revolver、Blackhat Jazz 黑帽爵士、Another Brick、Bar Wo沃、Y&L Bar、Hello Taipei Sport Space、BUDA 好運豬酒吧 Taproom & Wine、BAR FEST、三重奏比特司 Trio bitters、House、劑院 Dose Cuisine & Malt、B Line by A Train、無意義、酒販角落、渣男 Taiwan Bistro 古亭四渣、戲台酒館 Theater Trattoria、AWT Bistro下班後餐酒館、AL CICCHETTO HUASHAN BISTRO、SipSip Bar & Restaurant、Mélange Bar a Vin 美日餐酒館、The Misanthrope Society 厭世會社、慢慢bistro、華山町餐酒館、禾多餐酒館 台大徐州店、Bacco 私廚小酒館、南門酒場、TAKU日式串燒、南涼、小窩聚聚燒烤居酒屋、狸貓酒食屋、居食屋和民 站前店、鴉天狗平價日式串燒、勉強中 日式海鮮手作料理、狗一下居酒食堂 西門店、阿薄郎薄皮餃子 公館店、鳴田酒舫 TomorrowWineShop、Corner Sip 角啜 Wine Bar、Floating Taipei、Bar Emperor、Vin Nature 45 自然埕、喵仔間 Niau-á king、家飲 TAKUSYAKU Bistro & Bar、Insieme Italian Wine Bar、Salon et Tutu 酴塗小酒館 Wine bar、發琴吧、魚塭、Intox、AKA QUANDO BAR、Bar Gaze Medusa 凝視・梅杜莎、Yoi Bar、吉姆老爹 台北大稻埕店、星夜Messier 87 bar、Vanish Cafe & Bar、The Velvet Aboveground Cafe、Vault cafe & Bar、第酒感、角落小吧 Corner Bar、No Worries Cafe 大稻埕碼頭店、Le Wine Bar、以賽亞 Isaiah、NEON CAFÉ & BAR 霓光咖啡+酒吧、桁下餐酒館 Kitchen & Bar、不自然葡萄酒 NotSoNatural、chill 憩 bar、SAKAbonbon Cafe & Bistro、GALERIE Bistro 家樂利小酒館、WOWFFIZI cafe&Bistro 烏菲茲餐酒館、迪宅南洋餐酒 DEE JAI BISTRO、叁壹居酒屋Izakaya、滿酌屋 mansyakuya 大同原始燒、丼魂 丼飯居酒屋 雙連店、魚兵衛太春和食處、牆角一扇門、一寸一杯Cyotto Ippai、燈亮有酒 Light Up Bar、烏托邦 Utopia Taipei、The park J、Drunk Shelter Hankou、巧軒飲室 CH Draft Room、LDJ 酒吧 Liberty Drip & Juke Bar、kani kani cafe&bar、酒肆西門 Ximen Beer Bar、Barchef Taipei.SI、酒咖飲冰室 JIU KA Bistro & Bar、巷內酒吧 MIN SHELTER、Bar Stardust 星塵、VD COFFEE、Galaxy 星翼 coffee & bar、群CYUN BAR、G2PARADISE、KHouse 化學實驗室、火山口 Crater Lounge、JB Bar、灰色可樂 西門店 Gray Coke Bar、Miss 覓室、紅樓27號 Redhouse No.27、Bar Wish、哇噻精釀West Side Brews、CASA Cafe & Bar Taipei 城堡、88韓式酒館、邢梁香火町 XingLiang Bistro、SOL bistro 料理小酒館、料舘·酌、烤古醍 小酌串燒、Fuji Izakaya福吉居酒屋、貳捌貳串燒、燒鳩 刺身・串燒 成都路店、好客食堂 手作一夜干、西門靖 XimenJimmy、猛呷艋舺串燒、元味串燒-台北店、喜多肉和牛燒肉居酒屋、託夢玩具吧 Toymon、肆林Bistro、金手套 Golden's Bar、4024 肆零貳肆、Noobtent 菜鳥營地、墨拿 molabo 士林店、AZtec、渣男 Taiwan Bistro 天母八渣、摩德年代.繆斯餐酒館、醉痞餐酒館 Trippin' Dinner & Bar、Green Door 綠門 Lounge Bar、ACME Cafe Bar & Restaurant、MODISM Bar Club 摩德 天母店、Boulevard Cafe 林蔭美式餐酒食、Mio Vino Wine bar & Shop、小倉酒場 kokura_sakaba、瑪吉 Margi 原住民餐酒館、koji bistro 麥匊小酒館、ESV Bistro、baka 日本和牛餐酒館、RED HUT 洋房餐酒館、MaoInn Steak 錨隱廚餐酒館、三根居酒屋、赤紅醬燒 台式串烤、鳥哲 燒物專門店、岐阜串燒酒場、NO.4 STATION、酒菜檔、山茶花間 Café & Bistro、Kahu Craft Beer Garden、日勝生加賀屋 夕月BAR、藏馬料理 酒場、喝一杯小酒・串燒料理、気樂 Kiraku 居酒屋、CHILLYEAR 秋葉餐酒館、叁酉IZAKAYA、薇瓦琪義式餐酒館、蘇杭365上海餐酒館 北護店、孝居酒屋、炭物語、CHILLAX Craft Beer Bar、一生 現場 LIVE、陳三Chen*3 Bistro、沐∙雞尾酒 Moodcocktails、Try Now Town 空中餐酒吧、梨渦、掌門精釀啤酒 內湖店、水星球潛水餐廳酒吧、太鼓判ODEN BAR、酌屋、貝蛤蛤海鮮餐酒館 內湖店、Jolly Brewery & Restaurant、THE LOUNGE 大廳酒吧 台北六福萬怡酒店、搏感情 內湖店、Bar Domani 義式餐酒館、串居留居酒屋、SALÉ 莎蕾法式饗宴餐酒館、Agusto 奧古斯托義大利餐酒 內湖港墘店、TG Bistro 天亦閣、夏姿林餐酒館、幟町酒食、醉燈食居-西湖店、霜迎、風月居酒、一鷺串燒居酒屋 大直旗艦店、小南亭 創意居酒屋 內湖科學園區店、搏感情 葫洲店、宣棧生魚居酒屋、竹村居酒屋 中坡店、酆都串燒.料理、Beer李精釀小酒館、喀啦咖啡吧 Cara coffee and bar、台北漢來 大廳酒廊、南港川楓酒食館、GB 鮮釀餐廳 南港店、蘋果肉桂 Café & Bistro、艾朋牛排餐酒館、一夜食堂日式居酒屋、一肚子火 串燒、乾杯燒肉居酒屋 南港中信店、Single & Double、軌跡BAR TRACE、呼嚕小酒館 Purrson Bistro、好野吧Drink SPORT、徙巷小餐酒、Circle Bar、Puff Muzha、燒肉星球 燒肉 MUSIC BAR、李氏兄弟44號餐酒館、Book Bar、老酒霸居酒屋 景美店、窖父 Hide Out、Saku.wine bar、OFF GRID SHISHA、Bar FUSS 小酒館、ocean Taipei Bar、Jonnobi 關東煮 & 酒場、瑪德蓮小酒館、Open開房間桌遊餐酒館、桃源二村 Walden II 餐酒館、十二家串燒居酒屋、海王居酒屋、三茶六飯居酒屋、EZ5 Live House、Bacco 癮酒館、Bar Sunset、Trio 三重奏、Old Brick 運動酒吧、Juicetail Bar、+886 bar、Blursday Draft.Cafe、漾波酒食処 RippleSake、龍九 Kowloon、下課 Bar Shock、酒窖子、Metro23 Taipei、AW Wine、Uranium Cafe 鈾咖啡餐酒館、小島 Little Island CAFE & BAR、怪咖屋 THE WACKO HOUSE、JL小酒窩、操場酒吧、澗面小酒館 Bar & Cafe、BaBoon Bar、2020 cocktail&drinks、純愛小吃部 Pure Love Diner Bar、小公館咖啡 精釀啤酒、Pipe Live Music、喜咧、1702 enjoy、好處餐酒館、幽靈公館、L bar、ParkLife Plus+ 精釀啤酒專門、Café Paradis 去天堂的路上繞了點路、Rum 'n Bass Tiki Bar、小公園 Piccolo Parco Caffè e Bar、Perbacco 餐酒館、侶人 × 亂調、Aj's wine & bistro、Church Taipei、泰北婪 Sander Street、浮 Bistro、SENSE. SHISHA BAR、馡洛醚亞鎮 Philomia Town Bar、NISEI 二世 Speakeasy 餐酒館、Double Check、Haven Bar 寓酒館、Join酒隱 Lounge bar、WokinCrimson bar、角・四七 Corner 47、Dimple 酒窩 Bar、Last Bar、8528 Music Bar、oleno bar 林森店、雲霧．櫻 Kumo to Kiri Cigar Bar、Arno bar、Waroom Bar 暖閣、玻璃心Snowflake、莫內 Lounge bar、河馬寓所 H-Topia、Nine to Night Bar、Bar Amis、蘭香Lan Xiang、JUNO、ONE 9 Bar、角落提燈 らんたん corner lantern、Bar VIP、酒的時代、Ricco Saloon Bar、Sugar Bar、Lux Terrace BAR 林森店、枋square、Cafe Society 台北、暮 Taipei、80JAZZ Lounge Bar&Cafe、達文西視覺酒吧 Da Vinci Lounge Bar、臺日交流 Cafe & Bar Kiseki、UNCLE SHAWN 燒肉餐酒館 五條通三號店、石洞PUB My Place、Asami Bar、Swing piano bar、塵世酒吧 SENSE PUB、守伯鋼琴酒吧、Bar 月季、La Salle 森酒吧、VERO小酒館、GB 鮮釀餐廳 台北敦北店、fulbar、JK STUDIO 法式餐酒館 大直忠泰店、La Reine Margot Cave à Vin 瑪歌皇后、Cocoon池畔酒吧、覓's 咖啡小酒館 Miss Coffee Bar、GŪLŪ GURU、PLAYING Hookah Lounge、Little Burro Cocktail Eatery、Amber Land 微風松高店 Taproom、NightBloom 夜綻、捌伍添第 85TD Restaurant & Bar、老皮衣wine & sake、EN ROUTE、Gam ve Gam 玲酒選物、舒曼六號餐館 小巨蛋南京店、PROHIBITION.TAIPEI、LANDED、魔窟 Diablo's Lair、CHERRY SHAKE、The 18 Whisky & Cigar Lounge、safe & sound 安然無恙、中原客棧、Super 346 Live House、抿抿 MinMin、Kiss bar、淡水酒肉x大稻埕、馨亞 Le Jardin、La Sommet 華山之巔、Miss Strega Cafe & Bar 義大利女巫咖啡、teōi、夢婆 モウバ 炭火小酒館、Parko Parco 牛肚包義大利餐酒館、布娜飛小酒館 中山店、黑十餐酒館 Black Cross Bistro、PAPIPAPI 西班牙餐酒館 中山店、一村 Tobira Bar & restaurant、三味越泰餐酒吧、鐵之川 日式鐵板居酒屋、轉角612餐酒館、Aye Taipei Bar & Restaurant、和幸安里沖繩料理、AW Cafe Wine Bistro、紅皇后 川酒 RED QUEEN BISTRO、Les Muses Wine House、Savor Moon Shisha Bistro、26am 凌晨兩點餐酒館、九局下半 きゅう、技固吧 Chikubar 好酒夜食、秋吉日式串燒 市民大道店、貓 嗑睡 Cat Nap、Frame Taipei、父母 FUMU CAFE & BAR、雲川水月 蔬食餐酒館、魚蝦蟹餐酒館、Nomadland Ximen 餐酒館、泰chillla餐酒館、醉燈食居大直店、MAUI LOUNGE BAR、大隱酒食、Bea's Bistro 美式餐館、豚知 焼とん道場、一起烤串 林森店、昴家 居酒屋、平田屋日本家庭料理、丸物.串燒酒場、Tiny Thai 泰式串燒、秋吉串燒 忠孝店、乾杯燒肉居酒屋 本店、阿薄郎薄皮餃子 忠孝店、COCA 泰式串燒酒場、開西家、小酌食堂、絢鳥 あやとり 炭火燒鳥、三狐町、風來坊串串 錦州店、WE里 手工pizza・日本料理・串燒、年三十鐵板串燒居酒屋 松江店、燒鳥処、璞滿滿 八德店、神樂坂割烹、燒肉工房台北 Yakiniku sake bar、紅火食代 串燒專門店、軒嘩亭。定食。酒場、Beer Rush Taproom、Shannrock Taproom、掌門精釀啤酒 台北大安市民店、Craft House 手工啤酒+披薩、Gravity 磁場、Sleepy Jo Tavern 昏昏欲睡的喬、HOKY's Spirit Bar、Watersheds Lounge、SHOT 班、GB 鮮釀餐廳 台北南西店、Amber Land Bistro 遠東 GARDEN CITY、Le Fumoir 威士忌雪茄館、初初、流霞、Whisky Aura、Bacchus Lounge Bar、Coachman Cigar Club 馬夫雪茄館、Shalom-sabar 部落 bar、鳳 串燒酒居、條通小老闆串燒、京丘・炭火燒鳥專門店、Torishou鳥翔、品都串燒攤 忠孝、UNCLE SHAWN 燒肉餐酒館 大安一號店、吉利串燒Lucky Kushiyaki、HAIR SALON BISTRO餐酒館、THE Id Bar & Bistro、JAM、湧金啤酒 信義店、BLAH BLAH Bar、臺虎信義、attic trade company、Social Company 有趣人類社交局、叢林開始酒鬼超市 JUNGLE PLAY、Tiki Att4Fun、rén bistronomy、ANJU 新韓式餐酒館、1884 Taipei、DRUNK Taipei、臺虎西門、地酒博物館Distillery Museum、首爾夜 SEOUL TONIGHT、WXYZ 酒吧 台北北投雅樂軒、SAKEMARU日本酒酒藏 大直店、EXIT16 16號出口、水哥咖啡、MonBar 夢酒坊、JAPOLI義大利餐酒館、匯 Merge、芙洛娜 Flona Café&Bar 女巫主題酒吧、Lobby Lounge 台北萬豪酒店、Velvet Alley 絲絨巷餐酒館、FINANCIER BISTRO、Buckskin Beerhouse 柏克金啤酒餐廳、居酒屋 TAKUMI、010串燒、山葵大眾酒場、Crafted Beer & Co. 精釀啤酒屋、23 Music Room、掌門精釀啤酒 信義新天地店、鳥貴族 Torikizoku ATT 4 FUN信義店、Waybar Taipei、The Pub

**新北市（239）**：Alive 日末餐酒館、達摩貓、叁外、笑居樂食居酒屋、肉道場 繁盛居酒屋、鳳居酒屋、摩德動物美式餐館音樂酒吧、M9 音樂餐酒館、Português Piano Café 葡萄牙小酒館、佬闆食堂 創新台菜・餐酒、Hana Bar、荒煙露營風桌遊餐飲館、裏通路酒場、首爾餐酒館、軟爛餐酒館 LanNua Bistro、避楓棠 私藏酒食、布娜飛比利時餐酒館 板橋新埔店、放亖 台式餐酒館、僑Jo 餐酒館 Bistro+Bar、泰烤杯餐酒館、沉魚餐酒館、緣聚。酒食創作、Guten Morgen Brunch & Beer 貳巷食、Agusto 奧古斯托義大利餐酒 板橋創始店、小店、發肉燒肉餐酒 板橋三店、鳥藏燒き鳥居酒屋 板新店、村上一焼鳥、無為、逃生入口、鈴洛奇冷飲室／占心、懦夫救星、喉嚨借過、紅 Restaurant & Bar 瓏山林台北中和飯店、醉美 zueimei 原民餐酒館、獨酌小料理俱樂部、ANNY Pub、小惡魔酒吧、JACK BAR、Vogue Lounge、VOGUE 2 Café & Bistro、The Bar 瓏山林台北中和飯店、劉震川 YENKI BISTRO 元氣餐酒館、麥田鮮釀 Craft Beer Bistro、鳥居町日料居酒屋 中和店、光 早午餐・小酒館、TRATTORIA DI CLIFF 克里夫義式餐酒館、川頁居酒屋 酒肴、樂源 兩杯居酒屋、醉衍居 居酒屋 中和店、弍弎居食 日式料理專門店、串鯨居酒屋、岳燒鳥、IKKI 深夜食堂 中和店、炭山沐居酒食堂、鮮一串居酒屋、一緒串燒酒場 中和店、醺月 酒食居酒屋、鏊屋 串燒酒場 中和店、野馬焼き焼き、登坂居酒屋、加賀-田舍食酒屋、Boss 歡樂時光 bar、Tonight29、No.5 飛鏢 Bar、QUEEN 飛鏢 Bar、藍白拖Bar餐酒、玫瑰古堡品酒室、貓吞 がつがつ、ToTheMoooon 圖寞癮咖啡小酒館、燒勁炭烤、捌千代永和店、晚歸・微醺、永和保順33大眾食堂居酒屋、愛壽司居酒食堂、Wine Dirty Bar、1997Bar 壹玖酒柒、Hum Hum 酒的冰、上層發酵精釀啤酒 Bar Top、510 音樂酒BAR、小時光our times、一村小酒館 Oaktown burger grill、大排檔居酒屋 三重店、IFNIGHT BISTRO INFINITE 餐酒館、米炭火燒肉小酒館 三重店、川藏 日式料理串燒居酒屋、一起烤串 三重店、朝暮商行、Jasmine Bar、SECTION 9 深夜相談所、Drunk House 餐酒館、一日兩杯 COFFEE+.86、DEERMARK MUSIC BAR、MON 茫 Bar、Liquor Lounge、日蝕餐酒 Eclipse Bistro and Bar、老酒霸居酒屋 新莊店、左轉靠右咖啡酒吧、燒酒會、GOZEN Japanese Cuisine & Bar、Bar SHINRA 森羅、米炭火燒肉小酒館 新莊思源店、金色三麥 新莊晶冠店、米炭火燒肉小酒館 新莊迴龍店、秋好食串燒餐酒館、蘭廚 廣湘餐酒館、米炭火燒肉小酒館 新莊公園店、敘居酒屋、捌千代 新莊店、夜葉食堂 新莊店、柒息地串燒居酒屋 新莊迴龍店、舊丘串燒 新莊、酒桶串燒海鮮熱炒 新莊民安店、次郎串燒 新莊民安店、南非風華館、渣男 Taiwan Bistro 新店九渣、Sofa Bistro 沙發小餐館、八角Beer Bar、亂烤碳烤 新店三民店、串心屋居酒屋、鳥禾居酒屋、魚舞和食居酒屋、95食刻 北新旗艦店、日鮨居酒屋、玩 居酒屋、燒哦板前串燒、ACE CAFE & BISTRO、ALL-IN餐飲、野營餐酒館、酌炑鳥居酒屋 延吉店、汲寂 Bar Jijin、CP.BAR 暢飲酒吧、山頂洞人 The Caveman、Buon Pasta & Bar、貝蛤蛤海鮮餐酒館 樹林大安店、You+me 樹林小酒館、酌炑鳥とりどり酒場 土城中央店、湘暘居酒屋、醉月亭日式居酒屋、酒町目串燒居酒屋、醉餓感餐酒館 Drunk & Hungry、信本家串燒工坊、玖酒炭烤酒吧、月見酒場tsukimi.sakaba、米炭火燒肉小酒館 蘆洲三民店、日拾居、嚐趣、壹酒田、憤世嫉俗Bar、141 Bar、鳩BAR、Buddybar角落酒吧、Flying Shisha Bar、Island Life Craft Beer Balcony、I-La bar、pier salon & bar 碼頭沙龍餐酒館、Bar Qvevri 自然酒 淡海總部、BDG LE BISTRO、藍舍、HYGGE 滬閣、98，老搖滾，歲月、Haloé 日義燒烤餐酒館 淡水、滬尾之星 將捷金鬱金香酒店、渡船人景觀咖啡廳酒吧、伍一幸福、品味牛排餐酒館、LOBBY BAR、艾莉斯餐酒館、紅毛城旁邊咖啡餐酒館、文森食堂 RAYCA COFFEE 咖啡餐酒館、安然餐酒館、虎之子居酒屋 TORANOKO IZAKAYA、酒串廠串燒居酒屋 淡水店、犬神 居酒屋、原串小料理、潮岩居酒屋、陳年酒事 Darts 餐酒館、未來號2030 Craftbeer Bistro、Dream Start Pub 運動飛鏢餐酒館、蔦燒日式居酒屋 汐止店、海人串燒居酒屋、炙心居酒屋、廚魂居酒屋、9% UNIQUE NIGHT PERSON、Black Sugar、啉啉精釀 Lim Lim Craft、Cozy Mozy 葡萄酒吧、深杯子 林口店 La Copa Vinoteca、Garrison、Best Brews精釀吧、HighBall Cigar Bar、立陶宛小酒吧 Little-one Bar、The Tudor Inn Bar and Restaurant、JAPOLI義大利餐酒館 林口三井店、浮島展悅 Söt cafe Bistronomy、柒息地串燒居酒屋 林口遠雄店、鏊屋 串燒酒場 林口文化店、蔦燒日式居酒屋 林口文化店、炭極串燒、酒串碳烤BBQ 林口店、博多天神、指紋串燒、飲樂啤酒串燒、河源町酒場、5168 宵夜燒烤餐酒館、乾杯燒肉居酒屋 林口店、花酒間 Cocktail Bar、好命 Homie 餐酒館、享聚餐酒館、月晚 MOON9、頑夢燒烤 台式居酒屋、酒桶串燒大排檔 保安旗艦店、酒窩串燒居酒屋、赤火日式居酒屋、鐵道燒烤屋、No8 Rider club bar、喝二杯串燒酒場、Burbar 啵吧美式餐酒吧、不專業小酒館、酒窩、老串角居酒屋 三峽店、小酌食光、乾杯燒肉居酒屋 新莊宏匯店、玖肴處、捌陸串燒、The Mesh Bar、OUTOUTBEER 精釀啤酒、九月酒串燒、AURA、山城酒葩、九份老酒館咖啡、小秘苑燒肉餐酒、靠北叢山曉、Brasa西班牙餐酒館、悠哉酒吧、誰有空串燒居酒屋、墨爾 Bistro、隱居居酒屋 蘆洲三民店、酒茶室

**桃園市（189）**：一日一酒館 DayByDay、Nika Bar、福田商店 ふくだや、初心．日式食堂、市浬居、鳥璇 焼き鳥、暮酌居酒屋、五坪就醉、竹村居酒屋 興豐店、JO串燒酒場居酒屋、一峰燒魚居酒屋、樂町 居酒屋、土二炭火居酒屋、麓島 居酒聚場、瑞歐 Real Bar、Bar NVM、尋暱餐酒館 Trésor Bistro、甘願餐酒館、一點酒意 小酒窩 1.91 BISTRO、The Healer 餐酒館、野斯複合式運動餐酒館、隱 串燒酒場、樂福利餐酒館、盎司餐酒館、Roux Bistro、#15 Bistro 拾伍號餐酒館、Mistars串燒酒場、不要問餐酒館、貝蛤蛤海鮮餐酒館 廣福店、LOCAL LAZE、HOM 餐酒館、諾亞方舟經典餐廳、Harbour Bistro & Bar 安定区餐酒館、睦月餐酒 MoonYeast 青埔店、一畝田居酒屋、儒火儒荼 居酒屋、納糧食酒場、光 串燒酒場、樂 x 福達磨串燒居酒屋 中正店、玖貳零 920 lounge bar、SUNSETCUBE Bar、AMICO餐酒館、Make Up Music Bar、幽林串烤Bar、AL.CO. 餐酒館 傲客佳人、Magic Pub、泰嶼 Thai-island Bistro 餐酒館、STAR BAR、水精靈talking bar、IDEA Jazz Tavern、BINGOBISTRO、海耶 原式餐酒館、Bar Half 一半餐酒、小森靈餐酒館bistro、吾栖 Home Bistro、澗水瀾餐酒館、Bar-Code Matcha&Bistro、酉客棧 유주막 U Chicken Bistro、藏王極上燒肉餐酒館 中央店、Queen A. 女王餐酒館、派對客小酒館、186 蔬食餐酒館、貝蛤蛤海鮮餐酒館 中央西店、Main 蛋 餐酒館、中山336南洋餐酒館、玖局 JIU JU BAR、丸山焼肉啤酒所3.0、從心Bistronomie 義式餐廳、原吧。酒吧、和平咖啡館、禾豐居酒屋、熊禾家 居酒食堂、鶴丹亭 串燒酒場、柒息地串燒居酒屋 中壢店、朝酒晚舞、島福 壹號店、巢SU 居酒屋 炭火串焼と四季旬創、鰭流居酒屋、Shiro-Ya 居酒屋、焱匠居酒屋、荻家 串炸。小料理、火燒島日式平價啤酒屋、燒鳥大喜 焼き鳥、炭火人生、宮崎居酒屋、蒲原居酒屋、邊境串燒 SideBBQ、鐵炭魂創意料理工作室、胖食堂、燒究食寓 青埔店、和也 串燒專門 莊敬本店、崧匠燒鳥屋台 中壢店、五月蠅、熊 居酒屋、名賀日式料理、吉村日式居酒屋、和也串燒小酒館 中美店、酒藏餐廳、酒窩主題式啤酒屋、大池覓蜜、類聚 Bistro、占杯杯義式餐酒館、續攤台式餐酒館、珧哥家、樂熺、勝町日式居酒屋、Comfy Coffee Bistro、慶祝音樂酒吧、燒鳥串道 八德店、燒BAR串燒、活力Bar、人中小姐很有事Bistro餐酒館、燒坐一下、慕久居酒屋、敘Jo居酒屋、洛庵居酒屋、熾燒串烤 大同店、貳串燒殿、米炭火燒肉小酒館 桃園三民店、今朝酒居 藝文店、川御燒肉居酒屋、Courage Bar、夜間飛行BAR、BAR VIỆT、常試放空 Chill Sip Bar、Corner 32 Lounge Bar、野火串燒、熾燒串烤 南崁店、大煙斗音樂Pub、The Fat Yak 胖犛牛異國料理餐酒館、居酒屋瑠璃、Vesper Cigar Bar 偉朋雪茄館、Ariel酒吧、焰遇串燒BAR、DOUBLE II 咖啡餐酒館、天幕餐酒館Tianmu、野馬精釀、Bistro181、大排檔居酒屋活海鮮 南崁店、漁多甜日式居酒屋、瀧月串燒 Takizuki Skewers、鐵男居酒屋、大排檔居酒屋 南竹店、Delayed、甲酒麥泉、桃園認真串 龜山店、藍色天空BlueSky、寶萊納啤酒餐廳、柒息地串燒居酒屋 龜山文學店、上班族串燒居酒屋、鳥炙炭火燒鳥、螈屋日式關東煮、酒串碳烤BBQ 長庚店、強熾串燒、小剛串燒、烤三小炭烤串物專門店、小南亭、栗ノ木 kurinoki、Vivian's home、梅山西街居酒屋、拾捌手作料理 定食 居酒屋、霞姐鯊魚煙小酒館、東盈日式串燒、醺 pub、大池 Front 景觀 BISTRO & Cafe、喝BAR小館、等等Bar、大王麻辣居酒屋 龍潭店、嬤 日式 串燒屋、燒鳥串道 龍潭北龍店、神鱻串燒 龍潭店、四季興燒烤、池畔吧 大溪笠復威斯汀度假酒店、昨天音樂運動酒吧、酒對了Bar、大廳酒吧 大溪笠復威斯汀度假酒店、El Campo、奧山 Okuyama 雪茄館、享CHILL Cafe & Bistro、SUNMAI BAR 航站一店、沙貝燒烤青埔宵夜店、藏王極上燒肉餐酒館 青埔店、酒米食堂 chumi canteen 大園店、炎鼎、乾杯燒肉居酒屋 桃園華泰名品城店、睦月餐酒 MoonYeast 中路店、聚鼎小酒館、C'est La Vie 飛鏢生活館、夜葉食堂 中壢店

**台中市（282）**：RE:BAR、Common Good bar 都好餐酒吧、苿ㄨㄟˋ、Wei Bar、PAUSE、公海 Gong High、Lūlo、臺虎臺中、Monogatari M物語、威風閣、AXshisha 水煙酒吧 五權店、FOREST SIDE No.2、山水角舖咖啡 Corner coffee bar、DAZE 合歡、渣草叢紳、Zodiac pour 木星傾注、aurma 台中酒吧、月霞 Moonher.bar、BLKOUT SHISHA BAR、340 Coffee & Bar、NOD COFFEE BAR & SAKE BAR、Ash Shisha Super Lounge 灰燼餐酒館、NoneLeft Taichung 義式餐酒館、Mosso餐酒館、Orgasmo Taiwan Craft Beer、貝斯門PIANO BAR、Nomou 飲もう日本酒吧 台中店、Noir-island 主題餐酒館、絆 LimJiuLa 小酒館、諾 Akashi Bistro、UNCLE SHAWN 燒肉餐酒館 台中店、紅盒子 Le Rouge 美式餐酒館、Asiino 二驢餐酒館、五兩六餐酒館、醉惡餐酒館、禾壤餐酒館 SOIL RESTAURANT、西西里義式餐酒館、共話餐酒館、Le Bistro Blanc 高帽鄉廚 白、吳留手串燒居酒屋 勤美店、miso izakaya 日式串燒居酒屋 美村店、伍隱日式居酒屋、鳥重地雞燒、小麥所居酒屋 勤美店、久根食事、織田信長串燒酒場 東興分鋪、旬.味酒藏、靜居酒屋、吉村海鮮居酒屋、禾食燒深夜食堂、大醬無煙燒烤 創始店、三更食肆 Late Night Izakaya 深夜食堂、DG Talking Bar、Wales Coffee Bar、旅覓酒吧、LAVA Shisha Lounge、狸腕 Saloon、響 HIBIKI、暢真所 Gone Real bistro & bar、Sica 餐酒館、Again Pub、哈斯葵洋酒 Cellar Café & Bar、蟲洞 Wormhole、林酒店 林酒廊、Nineteen 19 餐酒 Bar、聚吧飛鏢餐酒坊、滼荷鋼琴酒吧、WXYZ Bar 台中星享道雅樂軒、A-Plus 酒吧、476 Bistro、大廳酒吧 長榮桂冠酒店台中、三個盤子暢飲串燒店、鈕吧音樂餐廳、86酒吧、酉食YouShi、啤士多精釀啤酒餐廳 西屯店、今鶴 Jinher Cafe & Bistro 逢甲店、薇絲妲 Vesta 餐酒館、FRIENDS Bistro、不獲餐酒館、Spot On 餐酒館、愛釀餐酒館 iBREW-BEER BISTRO、Lighting Room 餐酒館、道滿酒場、三条河原町 江戶居酒屋 惠中店、肉玉串燒居酒屋 ROUYU IZAKAYA、巷內坐、滝酒食熱炒串燒居酒屋、木酔 Ki Yoi 居酒屋、百舌屋もず屋、稷旬蒔堂、黑心大眾酒場、鳥伴居酒屋、橙月串燒 西屯店、三更肆時、隨便吧 音樂餐廳、AMAzing Bar、花宅HanaTaku、OHCATaichung、ReBeatHole 打打洞 餐酒館、J-one音樂酒吧、日屿夜 DayNight、夢醞酒吧、拾暖 Warm bar、AXshisha 水煙酒吧 崇德店、遞酒分局餐酒館、Grand Bar 薆喝吧、音樂廚房鋼琴酒吧、open 美食飛鏢酒吧、巷往餐酒館、淳酒吧、THE BASE Bar、San Hill wine & bar、More時尚音樂酒吧、參餐 義式餐酒館、谷奇娜餐酒館 KUCINA bistro、90后餐酒館、OOO Cafe & Bistro 歐歐歐蔬食餐酒館、Quisine 菓芯蔬食餐酒館、辛峯食 手作料理×關東煮、高空餐酒館 Rooftop XOXO Bistro、容燒居酒屋 崇德加盟店、燈伙·炭火酒場、豐聿町、宵炭串串、港町十三番地 梅川店、小小麥 鮨遇、宵之月 居酒屋、街角、兩點半串場 漢口總店、火燒坊 串燒、甲紅居酒屋 台中北屯店、心居酒屋、天滿 tian man 炉端燒居酒屋、揚 居酒屋、隱 日式居酒屋、大王麻辣居酒屋、澤村日本料理、大廟口燒烤、夜燒炭烤居酒屋 中清店、886柏德虎、Bar 拾玖 19、杉記 Shanji、Savia Taichung、LUX 奢華鋼琴酒吧、WINE NOT 自然酒、Three Club 三號酒館 台中店、炬伙、Ayres Tango 阿根廷牛排餐酒館、王府井鐵板燒餐酒館、布娜飛紅酒餐酒館 漢神洲際店、容燒居酒屋 北屯南興店、蛋串燒鹽烤居酒屋、風屋台酒場、沐嶼、樂敲高爾夫餐酒館 La Chill Golf、熱點人文餐酒館、穆德餐酒館、葡樂酒窖、X-Cube Taichung、TUBE Bar & restaurant、鳥梵炭火燒鳥、辛巴音樂餐廳、Hiface 高菲斯餐酒館、誠大燒酒館、醬好台式餐酒館 Just Good Bistro、灸居串燒居酒屋 南屯店、丼閦居酒屋、萬舌居、容燒居酒屋 文心南七店、墨 串燒居酒屋、小麥所居酒屋 公益店、禾樂日式料理、白燒炭火串燒、緣夜串燒居酒屋、御緣居酒屋、WOOSA music lounge bar、陸樓 Bar、WR music bar 音樂酒吧、Funway Bar、老麥PUB、SAO House、艾莉蕬餐酒館、傾城餐酒館、聚原民餐酒館、霧樂家釀酒食文化館、PSYCHO CYCLE 逍酵 自然派葡萄酒、布娜飛餐酒館 LaLaport台中店、路地裏 小料理、沐竹林居酒屋、第五酒廠、啃鶏酒食小賣所、DAT BISTRO、微醺學 餐酒館、Jungle Bistro 餐酒館、叁川居酒屋、夜燒碳烤居酒屋 高工店、Black Base BAR、酷柏車庫精釀啤酒 Coopergar、Zone by Voyage、陸酒 Sixnine Bar 東海店、1935 Cafe & Bar、農莊 Farmhouse 寵物酒吧、轉角餐酒館、想你好酒餐酒館、BLUES餐酒館、大醬無煙燒烤 台中東區店、熊轉家餐酒館、木木稻町 Mou Mou bakery and bistro、Five seven music bar、Pier88 餐酒館、欽拾七、禾捌串燒、逸樂亭 拉麵 炭火料理、阿裕燒烤居酒屋、賣烤倫串燒酒場 旗艦店、酉直 拉麵・炭火專門店、夜燒碳烤居酒屋 太平店、港町十三番地 太原店、Boss 燒烤音樂吧、Zone Out、淳月 Moon 音樂酒吧、貳樓飛鏢餐酒館、祈 日式居酒屋、定日式料理 炭烤串燒、一魂串燒居酒屋、水竹日本料理、巷仔內串燒屋、那一間串燒熱炒店、食貳串居酒屋、夜燒碳烤居酒屋 大里店、Camélia 山茶花、大里町串烤攤、九族居酒屋、AEGO、ALLEY 巷亭、夜幕 Cozy Night 餐酒館、蓋Bar、Story Bar、Glacier 餐酒館、將進酒台式居酒屋、摟貍台式居酒屋、濱酒場居酒屋、串三郎串燒居酒屋、小酌壽司屋、夏木日式炭火串燒、小酌串燒酒場、SoulBar 欣餐酒館、醉島餐酒館 JIU GEE beer bar、Boston Bar、The Shore 岸遇 餐酒館、Venda's Irish Pub 小艾爾蘭餐館、品赫 燒烤音樂酒吧、94 音樂餐廳酒吧、烤霸 BBQ BAR、夯串串燒、港町十三番地 福林店、養瀧酒藏居酒屋 西屯店、HoLin53 精釀餐館、竹仟 居酒屋、伍貳零酒 碳烤、串吧 串燒專門店、鬼燒 串物專門店、耕壽司 台中北屯后庄店、秋季 Izakaya、焼肉ショジョ Yakiniku SHOJO、月夜酒食 Tsukiyo Night、夜葉食堂 北平店、酒烤杯串燒、烏嗚餐酒館 wuwu Bistro、1491 Bistro 餐酒館、川前屋食式處、大中港飲酒公司、小酒ㄊㄨㄚ、Bar Twist、XPM somewhere、Pink.B Bistro & Bar、KAZAMA BAR 老虎城店、奧特羅餐酒館 OutlawSaloon、Somm Mixing Glass、WIN-9 BAR、CASTLE 城堡

**台南市（160）**：182 beer bar、Bar Horizon、NA Bar 誘人之夜、Axshisha 水煙酒吧 台南旗艦店、甲哩秀秀 Show Show Bar、微醒酒館、猴子水煙館、湟色 Bar、Ling Bar 嶺、良心酒場 民權總店、今鶴 Jinher 義式餐酒館 安平店、L'ESCARGOT 蝸牛小酒館、o-ló Bistro 洏樂餐酒、M-BAR 南美洲餐酒吧、索緹餐酒、Ai Wei Bistro、The Compass、玖二品生活食酒館、Midtown Tainan、GR Shisha Bar、丸裏小酒館、春宮居酒屋、野炭 燒鳥、灷.日式串燒酒場、弎梟、碳極一三一四居酒屋、鯨吞燒 串燒酒場 總本店、酒橫町大眾食堂、露台焼き鳥 Yakitori Bar、碳吉居酒屋、夜。遊 串燒酒場、千せん居酒屋、聚樂居酒屋JYURAKU、澤食屋、枋匠心手作、和が家日式家庭料理、水星俱樂部SUISEI CLUB、夫婦居食屋、無國籍Cheers Bar、DIRTY ROGER PUB、南方酒館、OH ROOM Listening Lounge、紅酒時光WineTime、Sing Bar、艾克斯義式餐酒館、走心 Zouxin Bistro & Wine、The Shack Bar & Grill Tainan、穀雨、船長先生餐酒館、溜酒溜酒餐酒館6969Bar、Ho達串燒酒場、銀樂日式手創料理、金屋台式居酒屋、月灯 居酒屋、昭和食有捌酒、厝边 n.b.r、青木森串燒小料理、吉禾居酒屋、福村居酒屋小料理、尬吧 Bar Mcgodd、Bar Malt、堤貝街酒吧、GiDDY、IPA cellar Sparrow brew、三百杯、嗨森Bar、THE SHOTTING FUN、岐門酒吧 KEY MEM、哩賀音樂酒吧、台南傳奇酒吧 Legends Tainan、子約Bar、東二精釀啤酒吧 Tongoh Craft Beer Bar、澐木YUNMU、燒未退燒烤、二刀流壽司串燒-立賢店、289吧、Luna Bar、W Music Bar、築光 Bistro, Coffee & Lounge、酒久、ANIMAL CLUB、SEVEN、加班bar、heylo. 安平、Dive Bar and Grubhut、葳苙二壘美式運動餐廳酒吧、heylo. 海安、EZ BAR、Free 9 club Tainan、Jacky Bistro、家根創意酒肴 安平店、Kira bistro、L'herbe 香草小餐酒、熱蘭遮餐酒館 福爾摩沙遊艇酒店、大間居酒屋、老拓音樂餐廳、弗拉弗米印度餐酒館 flavorflame、Bar Rich、上酒BAR、忘barれる、Veer Tainan、感覺吧 Feeling Pub、UNO Bar Tainan、霧街、小高的店、柒Bar、Bar Stir 浪琴記餐酒館、聖保羅PUB、Light&Muse 光與靈感餐酒館、Nomou 飲もう日式餐酒館 台南店、千秋商店 Sake & Listening Bar、串.旬味日式燒烤、萩廘 Hagi Kokugura、三兄弟20元串燒、烤杯日式燒烤、嗜物所x串燒酒場、酌玖 BAR、湘Bistro、LAZYMOON 月懶氏 酒吧、M.Bar Mixology 調酒系、相約越式音樂酒館、串場人間、獨領瘋燒、一本燒串燒、老闆不會喝燒烤、香串燒屋、原味燒、三角窗、COCK'MOTO、小姑娘、阿薩姆印度餐酒館 Assam、AX BAR、食慾串燒x啤酒屋、Blue Bird日式酒吧、S bar、七陶里季、DJ Bar & 黑膠唱片咖啡、UGM Music Bar、唐樓酒吧、蜂鳥巢音樂酒吧、The Render.fusion 福醺湯包餐酒館、Loft 樂飛運動餐酒、酒曇餐酒吧 J・T bar、大廳酒吧 台糖長榮酒店、baroom 小酒館、RUMpy Pumpy 朗姆吧小酒館、Corner Bar、乾杯燒肉居酒屋 台南南紡店、持酒書室映像館 AQUA chez Beanny、喬串燒酒場、米莉餐酒 Millie's bistro、武・バー 5 BAR、旺角居酒屋、百川居、醉老爺啤酒屋、原野屋食堂、巧然、One Way Bar、火気酒場、岄食串燒

**高雄市（271）**：Room12 調酒・包廂・歡唱、拾光餐酒館 Refind.bistro、Bar Rolling Dice、Neko Amazing Bar、Route28、彎掰ONE小酒館、DIAMOND BAR 鑽石吧、Bar Xtay、CrowBar屋枒、Bogota Bar、佇吧StandBar、Palisi Bar酒吧、BB SHOW PUB、御十三複合式餐酒館、COVE Kaohsiung、O.S. Osiris 小酒館、那間酒吧、冒險者酒吧、H BAR、Insomnia 酒館、Young.Bar、Old Wei's Music Bar、Mixer bar攪拌器、隔壁酒館Keh-Piah、AGO 雅閣 Piano Bar、問號Question.Bar、百樂門酒館、Summertime微醺音樂餐酒館、棲 QI BISTRO、離線Offline、林居酒吧、緹娜複合式酒館、迷路 音樂餐酒吧、Fusion Bar music & drinks、OverDose 酒吧、岩所製酒 iwaseizou、由加里 日式酒吧、小綠 Little Green 餐酒館、紅心皇后 Queen of hearts、Small Drink 醇小酌、9527 Bar & Bistro 餐酒吧、而今餐酒館x小城思甜點、After Treelight 樹光餐酒館、窩裡藏電影咖啡小酒館、翔集食堂、串居町、屋台居酒屋、夏の酌居酒屋、中山十八 酒居、小町居酒屋、禾楓亭日本料理居酒屋、砵蘭街 Portland Street、一杯、酌日Drunk Day、邂逅小酒館、Bar mura、Shamrock 聖洛克酒館、Dream ドリーム 高雄日式スナック、桃花源 The peach garden bar、屋里韓式餐酒館 Uli Korean Bistro、山寨 音樂餐廳、Club.8 八號酒館、DRUNK SAILOR、田力 Li Tian Bar、BEAST Bar&Grill 野獸美式餐廳、甘BAR、Brickyard 紅磚地窖、7弦Lu時尚音樂酒館、Lucky、Bistro 33美式歐陸廚房、貝佛街餐酒坊 Belfort Bistro、愛河澳洲ㄅㄚㄅㄨ叔叔餐酒館 Uncle Bob's Bar、柒隻貓日式串燒專門店、酒然間串燒居酒屋 JoRanJian kushiyaki、淺酒熱炒居酒屋、二一五串酒場、東京酒埸 愛河店、品益合樂屋 日本料理、ITTAN一炭、津筵 Yakiniku 燒肉酒館、熳温、烏龍食堂、墨岩居酒屋、滯漫、ACE Talking Bar、領域酒吧AreaMusicSofaBar、MERAKI SOCIAL HOUSE BAR & REST、爵尹音樂餐酒bar、SAVE&LOAD、Nova Whisky Bar 新星威士忌小酒館、Molynn Piano Bar、E&V沙發音樂酒吧、上善若水x萬豐飲料店、航海王餐酒館、Max Bar、Piggy Bar豬頭酒吧、float café bar、半島小酒館、壹0遛酒 Lounge Bar、Amore bar、華吟鋼琴酒吧、Murphy3 music bar、絕代芳華港式餐酒館、銀涓茶閣 Bar & Cafe 高雄旗艦店、Idei Hours 創意餐酒館 六合公園店、Lazy bistro慵、甘ma店美式運動酒吧、嗨泰餐酒館 HiThai、酒癮時尚音樂酒館、God時尚音樂酒館、世界が終るまでは、夜炭 日式燒鳥串燒居酒屋、豐和洋居酒屋、溫暖酒場 三多旗艦店、榮居酒屋 日本料理、創作居酒屋 豆、有樂町日本料理、Martin's炭火料理工坊、鉑釧・酒食販売、人良 焼き鳥 居酒屋、貓頭鷹酒館 Night Owl Pub、嗎哪小酒館 Manna Bistro、流浪者酒館 Rovers Tavern、酤獨葡萄酒 GUDU Natural Wine Bar、牛津啤酒屋Oxford、血腥瑪麗酒吧、萊克 LIKE Bar Lounge、藍世界啤酒屋、凱地啤酒屋、黑狗酒吧、璀璨星空Sky Bar、OOLALA餐酒館、酩月 Live 運動酒吧 Blue Moon、I star bar 愛瑪星高雄、厝 True Bar、Starlight 星光棧海景餐酒館、Cococina Bistro 餐酒館、欣殿萬飲 SHIN DIAN WAN YIN、ヒゲMasa 日本焼酎Bar、東京小城 五福店、Bar DUD、Numb Bar、C'est Bon Bar & Restaurant 高美店、夏夜音樂餐酒館 Music Bar、Moon月鯉灣景觀咖啡酒吧、燈下黑食酒堂、西西里爵士餐酒館、青羽青山 bar & bistro、簡單葡萄酒坊 Simple Wine Cellar、V&J Bistro 音樂餐酒館、一酒點意 美術館 1.91 BISTRO、T2 小酒館、品酒肆餐酒館、Parkside Bar & Grill、FOGGY Shisha & Bistro、湊 喫茶館 MINATO、打狗熱 TAKAO Fever、波特廚房餐酒館、冒煙的喬餐酒館 Smokey Joe's Bistro、今生餐酒 Life Flow Bistro、Piacere餐酒館、樓沉浸式餐酒館 LOU Immerse Bistro、UNCLE SHAWN 燒肉餐酒館 高雄店、詠月焼き鳥職人酒場、一間手烤 明華店、漁寅居酒屋、人生酒場、秋子居酒屋、豪力達日式串場、容燒居酒屋 高雄左營店、味市場·燒、卵和洋食、萊Bar 音樂餐酒館、AXshisha 高雄店、Terroir流浪吧、晚風雪茄館 The Late Hour、鸚鵡螺餐酒館 左營富國店、南島餐桌、Go Where& 飛鏢概念小酒館、Here Disco Pub、D-Meat 燒肉餐酒館、金典美式酒吧、MaturoVita Enoteca 錦杯吧小酒館、Just chill bistro、溫暖小酒場 巨蛋概念店、陋室餐酒館、都瓦哩印度廚房酒館、祕境餐酒館 Secret Coffee & Bistro、Piano56 義式料理餐酒館、搜秀、Social居酒屋、平也日式串燒、燒烤酒場、西部牛仔 WESTERN COWBOYS PUB、窩窩頭、OSKAY BAR、酒漾、WDG瓦犬居寵物友善餐酒館、溫暖酒場 後驛本店、印度美食餐酒館、酒食chill、五番座手串おいしい燒烤本舖、成局居酒屋、松町居酒屋、癮酒IN Enjoy bar 餐酒館、貓家 MUKU 燒酎專門バー、藍坊餐酒館、暮灣 Moor Bay BAR & Coffee、鉑金鋼琴酒吧、貝隆餐酒館、Lamp Disco、十刻 Good Times 餐酒藝廊、伴桌 Table Bistro、LAN°Rootnote 拉麵餐酒館、Lobenten Bar 高雄餐酒館、八十二番助大眾酒場、員外熱炒日式串燒、木木日九炭火料理、芭蒂音樂飛鏢酒吧、Swag Walking Bar 咖啡精釀啤酒吧、醺覓音樂酒吧、樓閣 Log Bar & Bistro、發現PUB、舞鏢閣複合式飛鏢吧、山田錦居、Ing 音樂酒吧、慢貓日式餐酒館、167餐酒館、聚眾燒烤、極度酒吧 Talking Bar、tuku bistro、墨門餐酒館 moment bar、iners saloon、Bar我回來了、老粗餐酒館、海邊的格瓦拉、万吉酒場、玖陸里串燒、明串燒、土地公碳烤、鮮訂味、The Pier Garden 渡船頭啤酒花園、癮 Shoot bistro、阿環日式海鮮串燒、三瑪串燒、天方夜譚 探索店、後浪 bistro & hair、KING 酒工坊沙發酒吧、Reborn餐酒館、0918 Enjoy Bar 音樂餐酒館、Dennis Wine Bar & Bistro 爵士餐酒館、穠本居 日式食堂居酒屋、943串燒屋、吾味、CEO時尚酒館、仁雄大眾酒場、棲木燒鳥專門店、貳八串燒、炭K9居酒屋、Starlight bar、MAKE、酒桑 居酒屋、落浮 Bar Loafin、大廳酒廊 高雄漢來大飯店、Crazy bar、Urban Soul Music Bar、The Bar 惹吧、咻揪來企居酒屋、醉魚、雪茄酒藏 Cigar and Lounge Bar、獺祭吧 Dassai Bar

**基隆市（6）**：閙 Now Bistro、布娜飛餐酒館 基隆好食城店、哈基咪海鮮餐酒館、辰哥的店、So fun music club、出雲居酒屋

**新竹市（62）**：轉生酒館、社畜微醺餐酒館 Tipsy Bistro、S餐酒館、Lapin餐酒館、隱逸軒隱世餐酒館 新竹國賓店、On Live餐酒館、EISEN BISTRO 艾昇小館、The Local's Bistro 現場馬拉桑餐酒館、THE BUTCHER CHEF 侍肉餐酒館、月夜串燒吧Moonnight BBQ、TAIVII 餐酒館、Make Camp Bistro 紮營餐酒館、屋頂食酒處、Go eat Tapas Dining BAR 西班牙餐酒館、貝蛤蛤海鮮餐酒館 新竹店、三合酒屋、DOCK Pizza & Bar 道可小酒館、Uncle Shawn 燒肉餐酒館 新竹店、Circle Bistro、喚味私烤、或者新州屋 OR House、Dining BAR KAORU、深夜食堂、蝸居、勝滝串酒場、新世界酒場ONE、三更沁食居酒屋、輕酒澤串物制作所、綠居酒屋みどり、燒夜串燒 新竹南大店、浪人炭燒居酒屋、人性 humanityBBQ、耕作酒食處 新竹關東店、小居酒日式串燒、天狗舞居酒屋、八百の炉、厚岸串燒 Hold on、燃手串 新竹北門店、拾燒食事、名古屋料亭、吉川居酒屋、和食川上日本料理、老炭 炭火料理、雅竹居酒屋、台灣壹碳烤 香山大庄店、市井蠔門 漁夫廚房 海鮮燒烤、公園前串燒 埔頂店、酒饌炭燒、乾杯燒肉居酒屋 新竹巨城店、Bar Bobi、凱渥餐酒館、挑夫音樂酒吧、掌門精釀啤酒 新竹迎曦店、將門串燒 城隍夜營、忻屋日式炭火料理、道端居酒食堂、焰魚堂、宙匯燒烤、乙田燒烤、和慕居食處、無店家料理 深夜烤魚總店、NYX. Trattoria ／ Bar ／ Bistro

**新竹縣（21）**：心匠居酒屋、廢材串燒酒場 高鐵店、十二路居酒屋、小居酒炭火串燒、Dela餐酒館、瑪希妲韓式餐酒館、道卡斯釀造 taokas brewing、Bistro302 原味料理餐廳、Pho. Xǔ 河煦越南風味小酒館、和岩 炭火燒肉串酒館、吉記串燒、吉比鮮釀 識酒館 GBA Brewery、哆桑の居酒屋、作伙自動旋轉串燒、小屋台やたい、勝彥食堂、旅人關東煮串燒酒場、UNCLE RAY 串燒 竹北店、LAZY 1983 Bistro、一夜乾日式串燒居酒屋、醺士雪茄餐酒館 Cigar Lounge

**苗栗縣（9）**：銅門燒烤 串燒居酒屋、賴桑串燒居酒屋、燒夜串燒 頭份店、mr.K餐酒館、酒匠串燒、醉紅複合式燒烤、39 串燒 Skewers、炭少年串燒、燒夜串燒 竹南大埔店

**彰化縣（19）**：魄曉餐飲館、Bistro Chillax 秋蕾義法餐酒館、汏腸圈台灣味餐酒館、巴午村 Music & Bistro 2號店、櫻燒烤、老酉yakitori炭火燒鳥、洵·職人工作坊、深YA食堂、小嶋 鳥燒居酒屋、小林燒烤、初原日式炭火居酒屋、貳叁精釀、蔵やき 串燒居酒屋、達摩居酒屋、瓏碳烤居酒屋、啄燒烤 炭火串燒、兩隻牛燒烤日式居酒屋、澤野燒烤板屋、金燒串燒

**南投縣（9）**：梵居酒屋、洄食堂、八番燒烤居酒舖、晉來美食居酒舖、櫚岸 La Palma 餐酒館、任性居食 老宅啤酒屋、明屋居酒屋、夜炭屋、環山居酒屋

**雲林縣（20）**：森雨餐酒館、初道小料理、成酌居酒屋、再亦杯居酒屋、日禾居酒屋、越串鵝居酒屋 斗六店、遊子日式居酒屋、角打串燒居酒屋 斗六店、品香居酒屋、傳橙串燒 斗六店、深夜食堂、魚佃串燒居酒屋 斗六店、品都串燒 斗六、二娘串燒海鮮生啤、忍者飛鏢餐酒館、好炭 Good Time、角打串燒居酒屋 虎尾總店、水源町二三九番地居酒屋、一串一杯、沐砌天台酒吧

**嘉義市（8）**：質醞義式餐酒館 Essence Bistro、SSR Lounge Bar、À Deux Bistrot、尋俠堂葡萄酒舖 嘉義店、嘉人酒場、人間煙火串烤居酒屋、滿月當前料理、泰悟餐酒館 Thai Woo Cafe & Eatery

**嘉義縣（1）**：547 音樂餐廳

**屏東縣（27）**：憶酒廊、櫻島居酒屋、默 More 手烤、鷺月餐酒館 Lu Yueh、Pulima Bistro 原食、2353 餐酒館、阿部壽司熱炒居酒屋、巷弄居酒屋、初火居酒屋、佐鶴居酒屋、有樂居酒屋、桑鳩居酒屋、諾薩餐酒館、HT Sky Bar 恆春、恆春石岸燒烤、老朋友夯奏會、東港土地公的餐酒館、角頭酒吧 Gatao Bar、久仰酒仰、Happydaze Bar 嘿黛絲酒吧、光頭生魚片主題居酒屋、塔台夯霸、歐絢 ocean 餐酒館、荷花軒水煙酒吧 小琉球、炙哆星日式燒烤BAR、貓吉大人、小琉球史奇波餐酒館 Skipper Bar & Kitchen

**宜蘭縣（34）**：津吉餐酒館、Mexa Fiesta 墨式狂熱、碳休今呷串燒酒場 宜蘭店、8號餐酒館、集咖啡 餐酒館 JI Express Cafe、陶意蘋串燒小酒館、彌森酒処、樂太郎食堂、人生聚場、夯Bar 串燒碳烤 宜蘭店、路邊烤肉 wildbbq、一燈燒魚本舖、塩旨串燒、秀 やま 炭火串燒、串居酒屋、浪爐端燒餐酒館、雛菊花茶屋、花愛現小酒館、Soul Food Bistro 壽福美墨小食部、ILLUSION 夢.春 咖啡廳酒吧、酒点、J BAR 酒吧、宵衣旰食、愚人居酒屋、賣烤肉的 羅東總店、函館串焼き丼物、哇烤。有貓。、BRO BISTRO、福岡串燒餐酒館 FUKUN CASUAL GRILL BAR、醴泉大廳酒吧、鳥大人 大眾酒場、蔥澡啤酒吧、一酔居酒屋、一杯起鐵板串燒酒食

**花蓮縣（15）**：福坊炭烤酌酒、樓上酒館、Space Time餐酒館、G.餐酒館、Life餐酒館、夜樓 Yellow Bar、煙花shisha bar、躼腳啤酒吧、阿邱食堂 Chiu's Bistro、吉食堂・居酒屋、Cafe Copita、8豆居酒屋、Lucy酒吧、酒肉朋友 燒酒店、涮嘴串燒屋

**台東縣（6）**：我D家 餐酒館、SANMUDONG 三木洞韓式餐酒館、有間惦餐酒館、鐵花餐酒館 南豐鐵花棧、CHILL cafe&bistro、大頭根餐酒館

**澎湖縣（4）**：鹿辺小酒場ロウビー、烤部亭 日式炭火串燒居酒屋、hasento inn 黑山頭、藍洞咖啡廳．餐酒館 Apatite

**金門縣（3）**：晨曦莊園 Dawn、品串燒、沼燒鳥

**連江縣（2）**：阿容的店 Natalie's Bar、一米海岸餐酒・咖啡

### 標為歇業的 54 間

雙北原有的店這次都比對過：區域搜尋有出現的視為營業中，沒出現的 470 間用店名逐間查。
以下依地圖上的標示：

- 永久歇業（40）
  - 台北市：HiBoRu、Histoire 隅意、崎白湯屋、Kitty Taipei、AHA Saloon、Yen Bar 紫豔酒吧、Drunk Play 爛醉不累、宜窩 EQUAL by TKLAB、Le Kief 菱玖洋服、Renga47 靈魂收容所、解鎖 J@YSOUL、隱侍餐酒館 The Samurai Bistro、WHEE! 下來玩、The Oasis Tavern 綠洲酒館、再聚 Reunion Place 港式餐酒、Irene's Lounge、TRIO Wine 三重奏、輪輪1976 和食茶酒駅、臥虎藏龍 Izakaya & Bar、PS Sake Bar 日本酒食処、Tavern D the RUM BAR、悄悄杯居酒屋 The Cup、LIFT FOOD & DRINKS、串燒殿 中山、歐買尬日式海鮮串燒 市民二店、一緒串燒酒場、吳留手 市民店、inari Izakaya 現代居酒屋、多桑串燒居酒屋、蔦燒日式居酒屋 安和店
  - 新北市：Asia 49 亞洲料理及酒廊、語你。酒食製作、李芙蓉 bistro、串燒殿 板橋、漁網居酒屋、Cow杯居酒屋、吃得起居酒屋、斗町313 居酒屋、友樂町居酒屋、黑小黑串燒
- 暫時關閉（14）
  - 台北市：Dobar、Bar Impromptu、Arman、冰茶專賣店 拉莫分部、Unknown Lounge Bar、Punch Out 打卡下班、昨天 Bistro & Flavor、墨子 I MOZI、Sea Cup Island 美式餐酒館、Mod SEQUEL、Gotjiou、JupJup 精釀生啤居酒屋
  - 新北市：柒息地串燒居酒屋 中和環球旗艦店、食柒串烤店

### 更新地址的 11 間

- 不醉居酒屋：苓雅區四維三路130之3號 → 苓雅區四維三路99-1號
- 印地安貓pub：斗六市中山路412號 → 斗六市大學路一段5之1號
- C Park by A Train：中山區松江路23-5號2樓 → 中山區南京東路一段13巷7弄11號1樓
- MMO Beer：大安區光復南路330號 → 松山區八德路二段371號
- Bibber Dessert Bar 酒徒的點心店：信義區信義路四段397號 → 大安區忠孝東路三段268號4樓
- 鈞太酒藏 DOMAINE WINE CELLARS：大安區仁愛路四段383號B1 → 大安區安和路一段102巷14號
- 花酒藏：大安區安和路一段33號 → 大安區仁愛路四段105巷3號
- Wine Cafe：大安區瑞安街1號 → 大安區瑞安街5號
- DUO Taipei Bar & Bistro：大安區大安路一段19巷33號 → 萬華區艋舺大道86巷42號
- Zentopia Taipei 禪托邦：大安區忠孝東路四段289號5樓 → 大安區忠孝東路四段289號B1
- 一串 串燒酒場：大安區延吉街62巷12號 → 大安區延吉街62巷3號

## v3.9.0（2026-12-22）新增的店

### 由公開來源找到、再以 Google 地圖確認的 55 間

| 店名 | 縣市 | 來源 |
|---|---|---|
| LE ROOM at MAD HOUSE | 台北市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| 黑松酒覓 松山三民店 | 台北市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| 飲覓 The Social Sips | 台北市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| 微型精釀啤酒吧 Beer Geek | 台北市 | [食尚玩家](https://supertaste.tvbs.com.tw/food/357279) |
| GIMME 信義新光A8店 | 台北市 | [食尚玩家](https://supertaste.tvbs.com.tw/food/362416) |
| UCHI 吾居炭火餐酒 | 台北市 | [食尚玩家](https://supertaste.tvbs.com.tw/food/356181) |
| Sappho Live Jazz | 台北市 | OpenStreetMap |
| LUMI Bar 星空酒吧 | 新北市 | [食尚玩家](https://supertaste.tvbs.com.tw/food/362124) |
| 霧語 Whisper | 新北市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| 天聖 525 酒食館 | 基隆市 | [媒體報導](https://www.bella.tw/articles/travel&foodies/45154) |
| Casa Picasso 畢加索餐廳 | 基隆市 | [媒體報導](https://www.bella.tw/articles/travel&foodies/45154) |
| 飲居 Behide | 桃園市 | OpenStreetMap |
| 軟木塞義法小館 | 桃園市 | [食尚玩家](https://supertaste.tvbs.com.tw/food/331526) |
| Bar Reviver | 新竹市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| 私嚐串燒居酒屋 中正店 | 新竹市 | [觀光署餐飲開放資料](https://data.gov.tw/dataset/7779) |
| Bamboo Bar 竹子 | 新竹縣 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| 彼刻義式餐酒館 | 新竹縣 | [觀光署餐飲開放資料](https://data.gov.tw/dataset/7779) |
| 今鶴義式餐酒館 | 新竹縣 | [食尚玩家](https://supertaste.tvbs.com.tw/food/356347) |
| PANO 24 高空酒吧 | 台中市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| ANTI | 台中市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| Voyage Bar & Bistro 酒途 | 台中市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| AN Bistro & Bar | 台中市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| 月聲 | 台中市 | OpenStreetMap |
| HECHO : Bar & Kitchen | 台中市 | [食尚玩家](https://supertaste.tvbs.com.tw/food/362637) |
| sōzai by LayLow | 台中市 | [食尚玩家](https://supertaste.tvbs.com.tw/food/362637) |
| Chan Chan 嬋潹 | 台中市 | [食尚玩家](https://supertaste.tvbs.com.tw/food/356650) |
| Bar easy | 台中市 | [Trip.com 整理](https://tw.trip.com/blog/taichung-bar/) |
| 二男居酒食事所 | 彰化縣 | [媒體報導](https://fooday.app/en/reviews/7gfPDMNxXqqQjB9FmWYBZm) |
| MUSA 居酒屋 | 南投縣 | [媒體報導](https://travel.yam.com/article/140534) |
| 小上海 × 海潮部落 | 南投縣 | [媒體報導](https://n.yam.com/Article/20260608974653) |
| 爵客精釀啤酒 | 雲林縣 | [觀光署餐飲開放資料](https://data.gov.tw/dataset/7779) |
| 好日子咖啡 goodnight cafe bar | 雲林縣 | [觀光署餐飲開放資料](https://data.gov.tw/dataset/7779) |
| Sunflower 黑膠搖滾屋 | 雲林縣 | [觀光署餐飲開放資料](https://data.gov.tw/dataset/7779) |
| 微醺餐酒館 南紡旗艦店 | 台南市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| Bar Firestone 打火石 | 台南市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| Dotch Bistro 兜齊餐酒館 | 台南市 | [食尚玩家](https://supertaste.tvbs.com.tw/food/328113) |
| 泉發 chuanfa | 台南市 | OpenStreetMap |
| 老地方 Bar Old Place | 高雄市 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| Look 瞧 小巷弄酒吧 | 高雄市 | [GQ 鹽埕酒吧專題](https://today.line.me/tw/v3/article/7NJZPVZ) |
| 酒場 清志郎 | 高雄市 | [GQ 鹽埕酒吧專題](https://today.line.me/tw/v3/article/7NJZPVZ) |
| Jazz 音樂酒吧 | 高雄市 | OpenStreetMap |
| 迷路小章魚餐酒館 高雄店 | 高雄市 | [食尚玩家](https://supertaste.tvbs.com.tw/food/331347) |
| 迷路小章魚餐酒館 墾丁店 | 屏東縣 | [食尚玩家](https://supertaste.tvbs.com.tw/food/335065) |
| 夜宵森食屋 | 屏東縣 | [Trip.com 整理](https://tw.trip.com/blog/kenting-bar/) |
| 沙灘小酒館 beach bistro | 屏東縣 | [食尚玩家](https://supertaste.tvbs.com.tw/food/336371) |
| 聚點2P's B&B | 屏東縣 | [Trip.com 整理](https://tw.trip.com/blog/kenting-bar/) |
| 虎炊稻 Höo Triptown | 屏東縣 | [食尚玩家](https://supertaste.tvbs.com.tw/food/355985) |
| TLB 廢墟餐酒館 Fresh Bistro | 屏東縣 | [食尚玩家](https://supertaste.tvbs.com.tw/food/356829) |
| 巴坦德創意酒吧 Mr. Bartender | 屏東縣 | [Trip.com 整理](https://tw.trip.com/blog/xiao-liuqiu-bar/) |
| 食光1998 | 宜蘭縣 | [食尚玩家](https://supertaste.tvbs.com.tw/food/356145) |
| BAR道 草本堂 | 花蓮縣 | [KK Bar 2026 活動店家](https://event.kkbar.com.tw/) |
| 雪莉 Wine Only | 花蓮縣 | [媒體報導](https://www.mirrormedia.mg/story/20250430tour002) |
| Bar young 青春 | 澎湖縣 | [食尚玩家](https://supertaste.tvbs.com.tw/food/360982) |
| Red Bar & Coffee | 澎湖縣 | [食尚玩家](https://supertaste.tvbs.com.tw/food/360982) |
| 暖堂 Warm hall | 連江縣 | [觀光署餐飲開放資料](https://data.gov.tw/dataset/7779) |

### 直接在 Google 地圖上找到的 438 間

**嘉義市（30）**：壹酒捌Bar、眠月餐酒、極光酒吧、U&ME 酒吧、N97 House、摩吧 More Bar、暮之熊 BrownBearBAR、JOIN'S CAFÉ & BISTRO、荒廟 Temple、山丘威力、Hoppy Express Bar、享酌105、Babylon Chiayi、456 Join Bar、肆樓、遞酒樓餐酒館、伴醉 Banzui、NCB餐酒館、O'my bar、齊爾斯 Cheers、餐寶居酒屋、Bar kilogram、The Paradise、夜貓音樂酒吧、誠侍酒吧、煽時酒食、串亦燒 嘉義保安店、一鳥一炭、邊境串燒 SIDE BBQ 嘉義諸羅、嗜物所x串燒酒場 嘉義店

**台東縣（20）**：轆間 Tatihi no lalan、有海 東岸露天酒吧、拉鏈 UNZIP BAR、地酒天餐酒館 DI JIU TIAN、燈塔 LightHouse BAR、時光小酒吧 BAR.TIME、Kasa、哪卡西大樂隊酒館、悄悄杯BAR、小森林x五個木、深黑義法餐酒館、海夜 Haiya、台東酒窩串燒、98.9音樂酒吧、米白樹 Mipaisu、邊境串燒 SIDE BBQ 臺東、村田餐酒館、肆零陸串燒酒場、壺烤瞎烤日式串燒、串燒吃漢居酒屋

**台北市（2）**：小地方 seams、老屁股

**金門縣（3）**：金門夜貓 Night Owl、茫Bar、藝耕 LIVE HOUSE

**彰化縣（33）**：幽石 The Grotto、酒號工作室 NO.9 WorkShop、半葉酒吧 midnight bar、聚 Together Pub、Timios Cafe & Bar 提米好吧、壞計畫·半線所 Bad Plan、城中後院 Backyard Bar、Free Will 啡嚐自由、昕 Music PUB、一緒哥巴哈 Uisge Beatha、queen pub 皇后酒吧、Nider Bar、酒霸140、紅番美式餐酒館、一日一生、阿三哥生啤酒、殼、角落酒吧、酒點、月夜不眠餐酒館、小酌時光、嘢呆 Bistro、酒室宋宅、THE NACH BAR 不醉不歸、BourbonBar 波苯飛鏢吧、Hi Relax、THE HOPE BAR、Ben Bar、6956半線鏢局、舞天狗日式串燒、禾醺 HEXUN 餐酒館、樂畇音樂咖啡町、冰箱酒吧 Fridge bar

**南投縣（13）**：Siotan 拾山、3JD HOME Lim Bar、十三樓 日咖夜酒、1985音樂公寓、月嶼 Moon Isle Bar、蓮 Lien PUB、布望2.0餐酒館、AZ Bar、小瑞士花園星空酒吧 SKY BAR、雲品酒店大廳酒吧、基地酒吧、布爾喬亞咖啡館、9527 Music Bar

**苗栗縣（13）**：酌日 Last Night Bar、星空音樂餐酒館、醉初餐酒館、69bar 陸酒吧、聖地牙哥Pub、9 bar、紫藤花與貓薄荷 Wisteria & Catnip Bar、原。Bar Yen、暮 酒吧 Moon Bistro 竹南店、Uncle Mc 麥大叔美式餐酒館、酒客 餐酒館、二哥三弟餐館、慕久餐酒館

**宜蘭縣（27）**：COZZZY BAR、Gambling Bar、解憂客棧Bar、DCC Draft Cocktail & Cafe 羅東那間、Slamfire Bar、光影 CAMPING Bar、黑膠咖啡微醺時光 NIGHTFALL BAR、SHASHA BAR、時令 Seasons bar、Free π Music Bar、拾光里酒吧 guang bar、原調、光頭餐酒館、Blue Bar、調到你家去、橋下 Under Bridge、尖間／啜 Yuhina/Sip、解憂客棧Bar 羅東店、船酒旦力、藍調酒館 Blues & Jazz、癸酉 kuiiubar、橋Bar Bridge、拉覓 烤魚原民餐酒館、醉甜小酒館、一酤小食、新買醉餐酒館 宜蘭旗艦店、奉 sake

**花蓮縣（36）**：夜底拾花 Flavor of the Night、settle down、三角形餐酒館、夜遊 Night Cruising、巴各浪餐酒館、天尼斯茶酒館、365Days 酒館、文藝復興音樂酒吧、VT-Bar、根室 Root lab BAR、宅度假 staycation、五米停留 five meters under、小酒窩 Tiny Bar、Beer需餐酒館、伍壹玖吧、瀾酒吧 RUM BAR BISTRO、給喝 BAR Come & Drink、AllStar Live House、原醉、蕨情男子的後花園、魔咒Bar、谷慕滋、祕密酒吧、2Bar spaceship、京祚串燒居酒屋、瀧寅酔居、CHILL桑 串燒居酒屋、木子食堂、冉冉、小巷子串燒、花町日式料理居酒屋、漁米串燒、一所懸命小料理、居酒屋しおん（紫苑）、山本屋、Masa go らくらく和食屋

**基隆市（14）**：橙 lounge Bar、SICILIA 西西里酒吧、夜漫 Slow Night、派對不倒翁 RolyPoly Bar、貳樓 Second floor Bar、Q BAR、橘子酒吧Orange、PAY ME 酒吧、哥倫布 Columbus Bar、那間居酒屋 Najian Izakaya、酒食伍夯、SHITO SHITO 現代居酒屋、Tori Kun 鳥勛、夯酒霸熱炒串燒居酒屋

**嘉義縣（6）**：槍與玫瑰、久聚、Bar Ga Nono 吧嘎耨耨、微醺餐酒館、串酒、淳井義式餐酒館

**新北市（21）**：小滿 土城深夜食堂、Aviation 放空吧、KI KI CO CO、Muse 板橋、安靜小酒館、Drunken Moon、海神弄局餐酒吧 板橋旗艦店、人文工坊、Chennel 1 bar、我們不要傷心了、營酌 Tavo Bar、印相餐酒 Tales in Focus Bistro Bar、Bar 98、ArkaWynn Bar 阿卡偉恩酒吧、1988餐館、認真餐酒館、好窩 OK bar、雋所、Area 61、26餐酒 Mystery、Lane 72 Bistro 板橋店

**雲林縣（5）**：酒空招待所、Sötinn 滴所、SUPER 8、home 肝酒吧、後院 houyuan

**澎湖縣（13）**：Hoda 吼搭、Island 嶼、Bar dou、嶼釀精釀酒吧、天嚐遞酒餐酒館、七號貨櫃 Container No.7、澎湖島啤酒小売所、Shelter 庇護所、洛克先生酒吧、The Beach Break、源 餐酒館、榮町居酒屋、Nick Bar

**連江縣（2）**：宅BAR小酒吧、飲就飲串串燒烤BAR

**新竹市（25）**：醺冊 Tipsy Tales、ROOM8、Bar Tree Hollow 樹洞、Eternal Area 光之迴廊、光年 Light year Lounge bar、JJ Cheers Bar、Bar RoutinE 例行公事、Eden Hall 酒托邦、Traveler 酒杯旅人、東前.隱、72Queen、Bar ArtRoom14 藝室、LAST CALL、D2餐酒館、Nomou-Bar Hsinchu、Baby18 Bar、可人珠寶行 COREN JEWELRY、B.O.Bar 波吧、1/3 Bar、KT餐酒館、October Bar、已叔福餐酒館、FuFu、Red Bar、Bar 蛤

**新竹縣（10）**：Bar Recode、失物招領所、WIDE AWAKE 竹北店、Echo 161、小角色餐酒、Le Wine Bar Zhubei、Mingle 餐酒館、Black7 Sake Bar、波粼 Polybox、Oh La La Wines & Coffee 歐啦啦葡萄酒

**屏東縣（53）**：Story Bar、巴貝多星屋 Barbados beach bar、轉轉 Run Bar 老屋、南風微醺 Tipsy Bar、畔bar、酒精路跑、Stephen & Tom bar 酒鳥窩、糠林酒場、Cowboy's Beach Bar & Grill、My醉精神病院、風續玖佰 Fengxu 900、馬的吧子行動吧、超直白俱樂部 Frankly Social Club、Alex Reggae Bar 雷鬼燒烤、吉魯吧 GiRu BAR、多久餐酒館 Dojubistro、D-Bull鏢局飛鏢餐酒館、玛古利兹调酒吧、KANAPA LIUQIU CLUB、酒窩 Bar Cave、靠岸 Shoreside Bar、琉球拌島、BuBBLe PoP、9 Bar Nine Bar、綠地俱樂部 Lotti Club、晚點見 SEE YA、Best Sport bar 貝斯特酒吧、歡囍餐酒館 ENJOY lifEEE.、揪一下bar、Rock2餐酒館、INN.bar 㱃吧、F18 LOUNGE BAR、李所 Sanders Bar & Lab、C.B.C經典酒吧、嵊音樂飛鏢吧、上海工廠 Factory26、2F Music Pub、J Pub、Red No.9餐酒館、蹦迪Bar Boomdi Bar、烈火青春餐酒館、90BAR、陸酒 Sixnine、SOWHAT dart bar、純愛百分百吧 Pure Love 100% Bar、阡陌一肆 瑞光總店、23號精釀啤酒 勝利星村店、貓耳朵貳店居酒屋、X'Fun 釋放餐酒館、H Bar Continue、HU BBQ BAR、氮醉 JoScubar、High Day bar

**台南市（18）**：奏匯 ToGather Bar、尋琴記 Find Gin Bar、King&Queen Bar、玖克JK•Bar、純愛酒場、朝茶暮酒 DAY TEA NIGHT BAR、Midnight Tainan 午夜勒戒所、L'Océanic Oyster Bar 生蠔酒吧、Tipsy & Co. Bar、共酗會、依舊室、擺渡人 Bistro、二頭龍 榕樹酒吧、賊仔坊酒吧 Den of thieves、Bar often常酒、沙野 Sprawl、萬老木炭行 LOUDMOON BAR、Bar Tannin 鞣

**桃園市（55）**：雲頂 Cloud Night、Bar Backstage、獨藥咖啡餐酒館 Poison Coffee Bistro、Mimi house、BAR SPEAKEASY 季、King Bistro Bar 國王酒吧、Chill Bar Taoyuan、Bar Exit/Nice Dog、Think of Bar 太空酒吧、寶樂咖啡餐酒館 Polar Coffee Bistro、Monster Music Pub、Shot一站音樂餐酒館、擺渡人酒吧 Ferryman Bar、之間 Bar among、惡狼傳說酒吧、酒氧、紐約時代美式餐酒館、捌貳PUB、淺草六區 ASAKUSA_ROKKU、糜鹿餐酒館、樹 The Tree、皇后區音樂酒吧、JOJO啾久餐酒吧、玩壞 bar、Sway 9 Bistro、酩酊酒吧、Solera咖啡餐酒館、Old Vibe bar、Mix Bistro美式餐廳調酒館、法愛 Live Band 音樂酒吧、酒窩BAR、中原貳貳壹 bistro、V bar 酒吧、一點酒意·桃花源 1.91 BISTRO、Barchill、3oz 三安士、Traveler 酒杯旅人 中原、雲 Cloud、Side By Side Coffee & Bar、Small.Kitto 去哪酒吧、烤酒Bar複合式餐酒館、旦暮、Blu Bar、ONE BAR、EMO勒戒所、不醒人室 AKA 脆功房、PIN Bistro & Bar、浪 Focus Music Bar、醉人餐酒館、夜更かしBar、The Oshare Club 洒落俱樂部、R8 Lounge Bar、Sabar、DROP PUB 抓吧、躲迷藏餐酒館 Hide-N-Seek Bistro

**台中市（21）**：11F Talking Bar、籤卦 Drawlots bar、Bar MED、Vox bar 莫思、Motley、Satan bar 小惡魔餐酒館、Hope Music Bar、Hugh's Bar、凅鄉 Lounge bar、Muse Music Bar、Real&Chill The Tasting Lounge、大廳酒吧 LOBBY LOUNGE、Nobody Knows Bar 無人知曉、Dream Bar、Don't Drink 飛鏢餐酒館、MUSOU 吾雙、Euphemia Bar 由扉酒吧、OutCha bistrobar、銀河音樂酒吧、rizy、FORMA by Dimension

**高雄市（18）**：上癮餐酒館 Addiction Bistro、初二 HouseSake•Bar、天空酒吧 Rooftop Bar 22、飲酒入室1964 Music Bar、OCEAN Kaohsiung、Nature Talking Bar、壹壹零捌酒吧、悟 Enlightenment Bar、Mystery Bar 神秘酒吧、BOOZE970 BAR、出獵 Hunting bar、Simple Talking Bar、南方避難所 Southern Haven、留聲酒吧、癮酒室 bar 194、路易斯酒吧 Lewis Lounge Bar、YX音樂酒吧Talking Bar、B one bar
