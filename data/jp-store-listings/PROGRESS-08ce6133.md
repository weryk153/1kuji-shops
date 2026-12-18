# 日本店頭販售名單進度（2026-12-19 JST）

固定發售窗為 2026-12-11 至 12-25 JST，含再販，排除 ONLINE。接續 PROGRESS-71af223b.md，基準 bc1e0de7。僅更新日本販售名單。

12 款由 43,279 增至 47,834 筆（+4,555），按商品與官方門市 ID 去重。跨商品有 32,607 個不同門市 ID，47 都道府縣皆有明細。完成 9/12 款全國、462/564 商品 × 都道府縣、6,912 商品 × 市區町村。19 款歷史索引合計 48,320 筆。未查與逾時不當成零，僅官方明示完売才記 sold_out，本批無新增完売。

## [Mrs. GREEN APPLE 官方表單](https://1kuji.com/shop_lists?product_id=mrsgreenapple4)

8,803 → 13,202 家。新增 22 縣 627 市區町村，47 縣 1,494 市區町村均已逐一核齊。按官方表單分區結果歸屬，保留官方地址原文。例如 ID 1007263 在新潟市北区結果，地址寫東区。核對 ID、店名、地址、狀態、所在查詢區與官方路線座標（四位小數）。舊列與原觀測日期保留。

|提交|正式地圖|市區町村|新增|12 款累計|MGA 尚缺|
|---|---|---:|---:|---:|---:|
|31b10f8b|[静岡県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=22)|34|266|43545|4133|
|7ed0efc8|[山梨県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=19)|22|122|43667|4011|
|29b1e187|[長野県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=20)|42|168|43835|3843|
|610c1cf9|[岐阜県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=21)|33|166|44001|3677|
|f1f3256d|[島根県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=32)|14|134|44135|3543|
|f072b18c|[山口県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=35)|16|131|44266|3412|
|7b84f78d|[香川県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=37)|16|129|44395|3283|
|e76679e0|[岡山県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=33)|28|240|44635|3043|
|c2d51267|[徳島県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=36)|21|133|44768|2910|
|f4b50396|[愛媛県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=38)|18|203|44971|2707|
|e064c76b|[高知県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=39)|25|134|45105|2573|
|745364f1|[青森県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=02)|31|268|45373|2305|
|550596c1|[宮城県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=04)|33|262|45635|2043|
|4caddc4c|[岩手県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=03)|29|177|45812|1866|
|cbc377a7|[秋田県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=05)|23|172|45984|1694|
|0fa1259a|[山形県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=06)|21|102|46086|1592|
|0fa114d1|[福島県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=07)|33|154|46240|1438|
|c90222a0|[新潟県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=15)|31|217|46457|1221|
|84011e6d|[栃木県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=09)|22|187|46644|1034|
|23cf560f|[茨城県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=08)|38|201|46845|833|
|c6a89b18|[群馬県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=10)|29|228|47073|605|
|b7319d89|[埼玉県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=11)|68|605|47678|0|

## 寶可夢再販與下一步

- 82d20689 [第一彈](https://1kuji.com/shop_lists?product_id=pk30th_1-2) 奈良 +83，12 款累計 47,761。廣島 20 市區町 134 家只存預期數。
- 08ce6133 [第二彈](https://1kuji.com/shop_lists?product_id=pk30th_2-2) 奈良 +73，12 款累計 47,834。廣島 19 市區町 112 家只存預期數。
- 下一步從第一彈広島市中区 34101（14 家）起，再查第二彈同區（12 家）。兩彈各完成 12 縣，全國分別已讀 3,544 和 3,082 筆。已知缺 246 筆，另有 100 組分母未知，兩彈各 34 縣、玩具總動員 32 縣。依各檔 coverage.prefectures 與 municipalities 續查。全國總缺額仍未知。

## 發布驗證

main 08ce6133 回讀索引、商品檔與 Git tree。MGA 大檔直接回讀曾中斷，最終以同內容重建 Git tree 並比對 main 樹 e20f1cdf7907c32a8491a53b8dfae94b670acec1。正式站 JSON 解析後以 JSON.stringify 逐字乘 31 加 charCodeAt(0) 取模 1000000007 的檢查碼與提交一致，index 468260455、MGA 783878711、第一彈 745936591、第二彈 165995936。

實測正式地圖 MGA 埼玉顯示全國完整、605/605 家，含 Lawson さいたま領家七丁目店。奈良[第一彈](https://1kuji-shops.pages.dev/shops?lottery=listings-pk30th_1-2&prefecture=29) 83/83、[第二彈](https://1kuji-shops.pages.dev/shops?lottery=listings-pk30th_2-2&prefecture=29) 73/73，均顯示部分地區及榛原店地址。皆為販售名單，非即時庫存。
