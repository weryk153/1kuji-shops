# 日本店頭販售名單 | 2026-12-18 JST

承接 [acb14536](PROGRESS-acb14536.md)，地圖已於 [e6e5916](https://github.com/weryk153/1kuji-shops/commit/e6e5916ab5264f92205f3efa0d775e02c9642939) 接入。本批只更新日本販售資料。2026-12-11 至 12-25 日本店頭發售及再販 12 款共 23,806 → 27,175 筆（+3,369），跨商品 20,650 個門市 ID，47 都道府縣均有明細。歷史索引 19 款共 27,661 筆。

完整商品與市區町村組合 3,224 → 3,559，完整商品與都道府縣組合 284 → 292/564。全國完整仍為 5 款。4 組已知缺 4,161 筆，另 268 組分母未知，含部分已讀地區。未查不算零。

## 官方逐區查核與部署

1 為 [寶可夢第一彈再販](https://1kuji.com/shop_lists?product_id=pk30th_1-2)，2,227 → 3,461 筆。2 為 [第二彈再販](https://1kuji.com/shop_lists?product_id=pk30th_2-2)，1,992 → 3,009 筆。3 為 [玩具總動員](https://1kuji.com/shop_lists?product_id=disney_toy9)，6,754 → 7,872 筆。三款各完成 11 縣。下表商品連結指向已實測的正式地圖。

|提交|商品|地區|新增市區町村|新增門市|明示完売|期間累計|已知缺口|
|---|---|---|---:|---:|---:|---:|---:|
|3b7f3e06|[1](https://1kuji-shops.pages.dev/shops?lottery=listings-pk30th_1-2&prefecture=28)|兵庫県|40|294|5|24100|7236|
|d83e4a04|[2](https://1kuji-shops.pages.dev/shops?lottery=listings-pk30th_2-2&prefecture=28)|兵庫県|37|243|1|24343|6993|
|bf9daef7|[1](https://1kuji-shops.pages.dev/shops?lottery=listings-pk30th_1-2&prefecture=12)|千葉県|46|468|4|24811|6525|
|556069f2|[2](https://1kuji-shops.pages.dev/shops?lottery=listings-pk30th_2-2&prefecture=12)|千葉県|46|393|0|25204|6132|
|e190f1c8|[1](https://1kuji-shops.pages.dev/shops?lottery=listings-pk30th_1-2&prefecture=14)|神奈川県|49|472|4|25676|5660|
|5fa3f13e|[2](https://1kuji-shops.pages.dev/shops?lottery=listings-pk30th_2-2&prefecture=14)|神奈川県|48|381|0|26057|5279|
|dcebd6f2|[3](https://1kuji-shops.pages.dev/shops?lottery=listings-disney_toy9&prefecture=34)|広島県|28|493|0|26550|4786|
|143519ec|[3](https://1kuji-shops.pages.dev/shops?lottery=listings-disney_toy9&prefecture=28)|兵庫県|41|625|0|27175|4161|

按商品及官方門市 ID 去重，逐市區與官方選單數量比對，保留原有明細與日期。新增 14 筆明示完売，其餘庫存未知。座標依當期官方路線連結核對至小數四位。官方查詢分區與地址有差異時保留原文。兩彈 1004039 列在八千代市，地址為船橋市。玩具總動員 1005269 的廣島市地址省略東區，23543 列在府中市，地址為福山市。

已讀回 main 12 款及索引，核對舊列、逐區數量及門市唯一性。正式站與 main 的 JSON 解析後重新序列化校驗值一致（沿用前批方法）。

- [index.json](https://1kuji-shops.pages.dev/data/jp-store-listings/index.json) 362890408
- [pk30th_1-2.json](https://1kuji-shops.pages.dev/data/jp-store-listings/pk30th_1-2.json) 351567886
- [disney_toy9.json](https://1kuji-shops.pages.dev/data/jp-store-listings/disney_toy9.json) 978669973
- [pk30th_2-2.json](https://1kuji-shops.pages.dev/data/jp-store-listings/pk30th_2-2.json) 698987737

## 續查斷點

玩具總動員從靜岡市葵區 22101 起。下列只保存官方選單數量，未讀門市。下一輪依實際查核日記錄 JST 日期。

|地區|市區町村|缺門市|起點代碼|起點|首區家數|
|---|---:|---:|---|---|---:|
|静岡県|38|662|22101|静岡市葵区|36|
|神奈川県|56|1325|14101|横浜市鶴見区|47|
|千葉県|57|1055|12101|千葉市中央区|50|
|埼玉県|70|1119|11101|さいたま市西区|9|
