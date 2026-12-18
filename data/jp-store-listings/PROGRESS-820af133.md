# 日本店頭販售名單 | 2026-12-18 JST

承接 [9513fda5](PROGRESS-9513fda5.md)，資料截至 [820af133](https://github.com/weryk153/1kuji-shops/commit/820af1332d38607f8914a548735dfb79da01921f)。日本 2026-12-11 至 12-25 店頭發售及再販 12 款，19,198 → 21,116 筆（+1,918），17,619 個不同門市 ID，47 都道府縣有明細。歷史索引另含 7 款，共 21,602 筆。

完整商品與市區町村組合 2,474 → 2,753，完整商品與都道府縣組合 266 → 273/564。全國完成 5 款（seitokainoana、5Hanayome22、ranma3、jra、kimetsu31）。另 23 組已知缺 10,220 筆，268 組分母未知。全國總缺口仍無法計算。

## [賽馬](https://1kuji.com/shop_lists?product_id=jra) 全國完成

[賽馬明細](jra.json) 4,898 → 6,816 家。依官方公開表單逐區核對品項、結果數、門市 ID、店名、地址及路線座標（四位小數）。47 縣、官方列出的 1,166 個市區町村均符合預期，按商品及 ID 去重。未列市町不推為零。沿用既有資料格式，以 coverage.nationwide_complete 和索引項目的 nationwide_complete 判斷全國完成。

|提交|地區|新增市區町村|已讀／預期|期間累計|賽馬剩餘|
|---|---|---:|---:|---:|---:|
|1055991d|廣島|25|151/151|19349|1766|
|9fd2f67e|岐阜|31|152/152|19501|1614|
|8700b333|靜岡（不含濱松）|26|124/166|19625|1490|
|288febfe|靜岡（補濱松）|2|166/166|19667|1448|
|762c9385|千葉|41|324/324|19991|1124|
|871bacbe|兵庫|43|327/327|20318|797|
|095cf88b|埼玉預期更新|0|0/390|20318|798|
|0f6b8093|埼玉|63|390/390|20708|408|
|8f9f1877|神奈川|48|408/408|21116|0|

坂戶市 11239 選單從 3 家增至 4 家，已讀到 BOOKOFF 及三家 Lawson，全國分母因此由 6,815 改為 6,816。濱松保留六位數代碼 221384、221392，88165 的官方地址同時列浜北区及浜名区。鎌ヶ谷市、茅ケ崎市選單與地址中的ケ／ヶ字形差異照錄。原 4,898 筆及其日期保留。新增未見明示完売，原有 3 筆完売保留。販售名單不代表即時庫存。

## 待查明細與斷點

[820af133](https://github.com/weryk153/1kuji-shops/commit/820af1332d38607f8914a548735dfb79da01921f) 新增 1,027 個市區町村的預期數，三款原有門市及日期不變。以下均為 counts_only，門市尚未讀取。寶可夢再販第一彈缺 2,671、第二彈缺 2,270、玩具總動員缺 5,279。建議先從第一彈沖繩那霸市 47201（12 家）收完整縣 46 家，再接第二彈京都府 26101 及第一彈京都府 26101，續查大阪等地。玩具總動員可從廣島 34101 起。依各 JSON 的 coverage.municipalities 讀取 missing_rows > 0 的項目，勿重查已完成地區。

|商品官方表單|縣別|未查市區町村|缺筆|首個未查市區町村|該區預期|
|---|---|---:|---:|---|---:|
|[pk30th_1-2](https://1kuji.com/shop_lists?product_id=pk30th_1-2)|北海道|44|186|01101 札幌市中央区|13|
|[pk30th_1-2](https://1kuji.com/shop_lists?product_id=pk30th_1-2)|千葉県|46|468|12101 千葉市中央区|23|
|[pk30th_1-2](https://1kuji.com/shop_lists?product_id=pk30th_1-2)|神奈川県|49|472|14101 横浜市鶴見区|8|
|[pk30th_1-2](https://1kuji.com/shop_lists?product_id=pk30th_1-2)|愛知県|58|410|23101 名古屋市千種区|6|
|[pk30th_1-2](https://1kuji.com/shop_lists?product_id=pk30th_1-2)|京都府|27|128|26101 京都市北区|6|
|[pk30th_1-2](https://1kuji.com/shop_lists?product_id=pk30th_1-2)|大阪府|62|480|27102 大阪市都島区|4|
|[pk30th_1-2](https://1kuji.com/shop_lists?product_id=pk30th_1-2)|兵庫県|40|294|28101 神戸市東灘区|8|
|[pk30th_1-2](https://1kuji.com/shop_lists?product_id=pk30th_1-2)|福岡県|39|187|40101 北九州市門司区|2|
|[pk30th_1-2](https://1kuji.com/shop_lists?product_id=pk30th_1-2)|沖縄県|13|46|47201 那覇市|12|
|[pk30th_2-2](https://1kuji.com/shop_lists?product_id=pk30th_2-2)|北海道|45|185|01101 札幌市中央区|12|
|[pk30th_2-2](https://1kuji.com/shop_lists?product_id=pk30th_2-2)|千葉県|46|393|12101 千葉市中央区|21|
|[pk30th_2-2](https://1kuji.com/shop_lists?product_id=pk30th_2-2)|神奈川県|48|381|14101 横浜市鶴見区|8|
|[pk30th_2-2](https://1kuji.com/shop_lists?product_id=pk30th_2-2)|愛知県|59|370|23101 名古屋市千種区|6|
|[pk30th_2-2](https://1kuji.com/shop_lists?product_id=pk30th_2-2)|京都府|25|95|26101 京都市北区|2|
|[pk30th_2-2](https://1kuji.com/shop_lists?product_id=pk30th_2-2)|大阪府|60|412|27102 大阪市都島区|4|
|[pk30th_2-2](https://1kuji.com/shop_lists?product_id=pk30th_2-2)|兵庫県|37|243|28101 神戸市東灘区|6|
|[pk30th_2-2](https://1kuji.com/shop_lists?product_id=pk30th_2-2)|福岡県|39|191|40101 北九州市門司区|3|
|[disney_toy9](https://1kuji.com/shop_lists?product_id=disney_toy9)|埼玉県|70|1119|11101 さいたま市西区|9|
|[disney_toy9](https://1kuji.com/shop_lists?product_id=disney_toy9)|千葉県|57|1055|12101 千葉市中央区|50|
|[disney_toy9](https://1kuji.com/shop_lists?product_id=disney_toy9)|神奈川県|56|1325|14101 横浜市鶴見区|47|
|[disney_toy9](https://1kuji.com/shop_lists?product_id=disney_toy9)|静岡県|38|662|22101 静岡市葵区|36|
|[disney_toy9](https://1kuji.com/shop_lists?product_id=disney_toy9)|兵庫県|41|625|28101 神戸市東灘区|22|
|[disney_toy9](https://1kuji.com/shop_lists?product_id=disney_toy9)|広島県|28|493|34101 広島市中区|51|

## 核對及部署

讀回 main 的索引及 12 款商品，核對筆數、ID 唯一性、縣別覆蓋和新增欄位。逐縣比對新增選單的市區町村代碼與數量校驗值。正式站 JSON 解析後重新序列化，沿用上次雜湊計算，五檔與 main 一致。

|正式站|雜湊|
|---|---:|
|[index](https://1kuji-shops.pages.dev/data/jp-store-listings/index.json)|656895970|
|[jra](https://1kuji-shops.pages.dev/data/jp-store-listings/jra.json)|789748304|
|[pk30th_1-2](https://1kuji-shops.pages.dev/data/jp-store-listings/pk30th_1-2.json)|218520943|
|[pk30th_2-2](https://1kuji-shops.pages.dev/data/jp-store-listings/pk30th_2-2.json)|404834186|
|[disney_toy9](https://1kuji-shops.pages.dev/data/jp-store-listings/disney_toy9.json)|56085698|

[日本找店頁](https://1kuji-shops.pages.dev/shops)正常開啟，未確認地圖載入此名單。地圖未修改，PR #10 仍開啟。
