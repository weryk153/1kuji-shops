# 日本店頭販售名單進度（2026-12-18 JST）

以 bc2516b8 的 index.json 與各商品 JSON 為準。查詢區間 2026-12-04 至 2027-01-01，包含再販。來源為 [一番くじ店頭查詢](https://1kuji.com/shop_lists) 公開商品、市區選單及結果。座標取自門市的地圖路線連結。名單無法證實即時庫存。

19 款均已有門市，共 1,596 筆商品與門市組合、1,329 個官方門市 ID。195 組商品與市町已核對完整，30 / 893 組商品與都道府縣已核對完整。已有明細的地區為北海道、秋田、東京、愛知、京都、大阪、鳥取、福岡、沖繩。其他 38 地區仍無明細。

- aikatsu8、seitokainoana、5Hanayome22、ranma3、kimetsu31 各 16 筆，均完成北海道、東京、愛知、大阪、福岡。
- disney_toy9 完成秋田、鳥取、沖繩。pk30th_2-2 和 harrypotter6 完成沖繩。沿用原來的觀測時間。
- choigosim、kusuriya2、eva20、zelda5、gkmas07、konjiki-no-gash、pk30th_1-2、tenipuri4、bluearchive4 已存東京各市區預期數，完成千代田區 203 筆，東京尚缺 5,430 筆。僅 gkmas07 的 71238、konjiki-no-gash 的 71238 與 45187 明示完売。
- jra 尚缺 6,764 筆，harrypotter6 尚缺 4,918 筆。以上三項合計至少缺 17,112 筆，其他未查地區總數未知。

續查時優先讀取 coverage.municipalities 的 counts_only 及缺口，跳過 complete。按商品與 shop_id 去重。缺少觀測日期不代表零家。各商品 source_url 可回到官方介面。地圖讀取需另行處理 PR #10。
