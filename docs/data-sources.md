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

**跟新店同一個門牌，可能已經換店或改名（目前都保留）**

| 原有店家 | 同門牌、Google 地圖上找得到的店 |
|---|---|
| 如煙人文餐酒館（屏東市） | 純愛百分百吧 |
| Bistro 121（桃園區） | 酒氧 |
| 玖迴餐酒吧（桃園區） | JOJO啾久餐酒吧 |
| 小串酒場 花蓮店 | CHILL桑 串燒居酒屋 |
| 屋物清酒（高雄鹽埕） | 有木田 |

**可能是同一間店登錄了兩次**

- Bitter Burro／Bitter Burro Cocktail Bar（台北市）
- 舟舟 Bar Boat／舟舟酒館 Bar Boat（台中市）
- 赤崁中藥行／赤崁中藥行 Speakeasy Bar（台南市）
- 水晶廊／水晶廊 Glass House（台南市）

**查過但沒有收錄**

- 永久歇業：不染（新竹市）、首波里和風洋食餐酒館（苗栗市）、離岸流 Outside（恆春）、
  野海子 WILD KID BAR（恆春）、鳶尾花與壹井吧（台南市）、瑪黑餐酒 敦南店（台北市）
- 暫時關閉：IKOU 伊口居酒屋、Roxy's（斗六）、甲紅居酒屋 恆春店、Wave Bar 冰郎（小琉球）、
  雷門酒場、W-Z 蝦窟（台東市）
- 資料不足：17小酌（嘉義市，地圖上有兩個地址）、LOVELAND（台東市，地圖上找不到）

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
