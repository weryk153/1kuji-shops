# 日本店頭販售名單 | 2026-12-19 JST

承接 [cd8a8de4](PROGRESS-cd8a8de4.md) 與 9737fbee。2026-12-11 至 12-25 日本實體發售及再販 12 款，31,382 → 33,289 筆（+1,907），跨商品 25,083 個門市 ID。47 都道府縣都有明細，5 款已全國完成。歷史索引 19 款共 33,775 筆。

商品 × 都道府縣完整 297 → 308 / 564，商品 × 市區町村完整 3,797 → 4,222。原先 854 筆缺口已補齊。再從原本總數未知的地區新增 1,053 筆明細。仍有 253 組分母未知，另 3 組已知缺 509 筆。未查、空白或逾時均不視為零。

## 官方查詢與逐批提交

[学園アイドルマスター Part7](https://1kuji.com/shop_lists?product_id=gkmas07) 470 → 1,382 筆，完整 9 縣。[新テニスの王子様](https://1kuji.com/shop_lists?product_id=tenipuri4) 373 → 1,368 筆，完整 8 縣。c531b29d 先存前者沖繩、奈良共 58 筆分母，dbb7e7ef 先存後者五地共 995 筆分母。

|提交|商品|正式地圖|市區町村|新增|明示完売|12 款累計|當時已知缺口|
|---|---|---|---:|---:|---:|---:|---:|
|ca405af7|學園偶像大師|[大阪府](https://1kuji-shops.pages.dev/shops?lottery=listings-gkmas07&prefecture=27)|54|245|6|31627|609|
|4945a3cb|學園偶像大師|[愛知県](https://1kuji-shops.pages.dev/shops?lottery=listings-gkmas07&prefecture=23)|56|329|8|31956|280|
|c988b1a2|學園偶像大師|[福岡県](https://1kuji-shops.pages.dev/shops?lottery=listings-gkmas07&prefecture=40)|40|154|1|32110|126|
|179760c6|學園偶像大師|[北海道](https://1kuji-shops.pages.dev/shops?lottery=listings-gkmas07&prefecture=01)|42|126|2|32236|0|
|c21fd7ce|學園偶像大師|[沖縄県](https://1kuji-shops.pages.dev/shops?lottery=listings-gkmas07&prefecture=47)|12|31|1|32267|27|
|bf59c046|學園偶像大師|[奈良県](https://1kuji-shops.pages.dev/shops?lottery=listings-gkmas07&prefecture=29)|11|27|0|32294|0|
|99890077|新網球王子|[沖縄県](https://1kuji-shops.pages.dev/shops?lottery=listings-tenipuri4&prefecture=47)|12|41|0|32335|954|
|ee8ae598|新網球王子|[北海道](https://1kuji-shops.pages.dev/shops?lottery=listings-tenipuri4&prefecture=01)|36|117|0|32452|837|
|9038b444|新網球王子|[福岡県](https://1kuji-shops.pages.dev/shops?lottery=listings-tenipuri4&prefecture=40)|45|190|0|32642|647|
|1874ddd5|新網球王子|[大阪府](https://1kuji-shops.pages.dev/shops?lottery=listings-tenipuri4&prefecture=27)|58|328|0|32970|319|
|17b23b08|新網球王子|[愛知県](https://1kuji-shops.pages.dev/shops?lottery=listings-tenipuri4&prefecture=23)|59|319|0|33289|0|

逐市區以一番賞官方公開查詢結果比對選單數及門市明細，依商品與官方門市 ID 去重，保留既有列與查詢日期。座標以當期路線連結核對至小數四位。兩款 90911 均歸在粕屋町，官方地址為志免町，保留原文及註記。只將明示完売的 18 筆標為完售，其餘庫存未知。

## 續查斷點

c7f411b2 另存新網球王子 tenipuri4 官方選單 117 個市區町村，共 509 筆，均為 counts_only，未計入明細。下一批從 28101 查起。

|地區|市區町村|缺門市|起點|首區家數|
|---|---:|---:|---|---:|
|兵庫県|39|161|28101 神戸市東灘区|3|
|神奈川県|41|182|14101 横浜市鶴見区|5|
|千葉県|37|166|12101 千葉市中央区|10|

## 發布驗證

從 main 讀回 12 款與索引，檢查既有列、唯一 ID、逐區數量和新增欄位。正式站與 main 解析後重新序列化校驗值如下。

- [index.json](https://1kuji-shops.pages.dev/data/jp-store-listings/index.json) 622984458
- [gkmas07.json](https://1kuji-shops.pages.dev/data/jp-store-listings/gkmas07.json) 578201753
- [tenipuri4.json](https://1kuji-shops.pages.dev/data/jp-store-listings/tenipuri4.json) 958165563

本批 11 個地圖組合均在正式找店頁切換驗證，家數相符且有門市名稱、地址。新網球王子愛知縣顯示 319/319 家及 BOOKSえみたす 甚目寺店。最後三縣另驗證顯示已公布家數、門市明細尚未核對。
