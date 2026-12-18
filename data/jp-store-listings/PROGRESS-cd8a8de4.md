# 日本店頭販售名單 | 2026-12-19 JST

承接 [143519ec](PROGRESS-143519ec.md)，基準 dd342e02。12/11 至 12/25 日本實體發售與再販 12 款，27,175 → 31,382 筆，跨商品 24,771 個門市 ID。47 都道府縣都有明細，全國完整 5 款。歷史索引 19 款 31,868 筆。

完整商品 × 市區町村 3,559 → 3,797，完整商品 × 都道府縣 292 → 297 / 564。上一批已知的 4,161 筆已全數補齊。另查 5 組官方總數並完成其中京都府，現在有 4 組已知尚缺 854 筆，另 263 組分母未知，含部分已讀區域，不可推算全國總缺口。

## 逐批明細

[玩具總動員](https://1kuji.com/shop_lists?product_id=disney_toy9) 7,872 → 12,033 筆，完整 15 縣。[学園アイドルマスター Part7](https://1kuji.com/shop_lists?product_id=gkmas07) 424 → 470 筆，完整 3 縣。1bc1d2ba 先保存後者 5 地 209 個市區町的官方選單共 900 筆預期數，未讀門市維持 counts_only。

|提交|正式地圖|市區町|新增明細|12 款累計|當時已知缺口|
|---|---|---:|---:|---:|---:|
|233c3177|[静岡県](https://1kuji-shops.pages.dev/shops?lottery=listings-disney_toy9&prefecture=22)|38|662|27837|3499|
|7d4132b9|[千葉県](https://1kuji-shops.pages.dev/shops?lottery=listings-disney_toy9&prefecture=12)|57|1055|28892|2444|
|76907da3|[埼玉県](https://1kuji-shops.pages.dev/shops?lottery=listings-disney_toy9&prefecture=11)|70|1119|30011|1325|
|ad011fcc|[神奈川県](https://1kuji-shops.pages.dev/shops?lottery=listings-disney_toy9&prefecture=14)|56|1325|31336|0|
|cd8a8de4|[京都府](https://1kuji-shops.pages.dev/shops?lottery=listings-gkmas07&prefecture=26)|17|46|31382|854|

官方公開查詢逐區比對門市明細與選單數，按商品與官方門市 ID 去重。座標依官方路線連結核對至小數四位。千葉 36724 列於大網白里市，保留官方地址的舊町名。新增僅京都 59878 未来屋書店 高の原店明示完売，其餘庫存未知。保留原門市與日期。

## 續查斷點

gkmas07 先從大阪市都島区 27102 開始，以下四地均已存完整選單，尚待逐區查明細。沿用官方市區代碼，北海道前補 0 至五位。

|地區|市區町|缺門市|起點|首區家數|
|---|---:|---:|---|---:|
|大阪府|54|245|27102 大阪市都島区|2|
|愛知県|56|329|23101 名古屋市千種区|2|
|福岡県|40|154|40103 北九州市若松区|1|
|北海道|42|126|01101 札幌市中央区|16|

## 發布核對

讀回 cd8a8de4 的 12 款與索引，檢查舊列不變、唯一 ID、逐區數量與新增欄位。正式站五個地圖連結實測均顯示相符的已核對家數及門市地址。神奈川顯示セブン‐イレブン 愛川角田店，京都顯示 Lawson 大久保町平盛店。下列 JSON 解析再序列化後的校驗值與 main 相符，沿用前批方法。

- [index.json](https://1kuji-shops.pages.dev/data/jp-store-listings/index.json) 669301968
- [disney_toy9.json](https://1kuji-shops.pages.dev/data/jp-store-listings/disney_toy9.json) 55487469
- [gkmas07.json](https://1kuji-shops.pages.dev/data/jp-store-listings/gkmas07.json) 555312045
