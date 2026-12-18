# 日本店頭販售名單 | 2026-12-18 JST

本次只計日本店頭發售日 2026-12-11 至 2026-12-25（含兩端，再販按該次店頭日）。資料版本 198dcc16f1706aeee712c1732c7a6c85acd50528。歷史 index.json 保留 19 款 3,544 筆，其中 7 款 486 筆在窗口外。從 44a3f57b 起窗口內 2,094 → 3,058 筆。縮短期間前已提交的 Harry Potter 74 筆只計入歷史。

12 款合計 2,452 個不同門市 ID，47 都道府縣均有明細。商品 × 都道府縣已核完 198/564，另 55 組有總數但未核完，311 組總數未知。已知至少缺 10,983 筆，未知範圍另計。商品 × 市區町村核完 457 組。只有明示「完売」才計完售，其餘狀態未知。資料為販售名單，不能用來判斷即時庫存。

|店頭日|品項與資料|已讀|核完縣數|總數未知縣數|已知缺口下限|已核完代碼|
|---|---|---:|---:|---:|---:|---|
|2026-12-12|[一番くじ 学園アイドルマスター Part7](gkmas07.json)|75|0|46|332|—|
|2026-12-12|[一番くじ 金色のガッシュ！！](konjiki-no-gash.json)|128|5|39|247|03, 19, 29, 39, 46|
|2026-12-14|[一番くじ Pokémon 30th ANNIVERSARY vol.1（再販売）](pk30th_1-2.json)|99|0|46|671|—|
|2026-12-14|[一番くじ 生徒会にも穴はある!](seitokainoana.json)|65|47|0|0|全部|
|2026-12-16|[一番くじ 五等分の花嫁＊ 〜beachside memories〜](5Hanayome22.json)|65|47|0|0|全部|
|2026-12-18|[一番くじ TVアニメ「らんま1/2」 ～中華コレクション～](ranma3.json)|65|47|0|0|全部|
|2026-12-18|[一番くじ サラブレッド 第1R](jra.json)|485|1|0|6330|32|
|2026-12-19|[一番くじ 〈トイ・ストーリー〉Toys' Glorious Memories](disney_toy9.json)|1305|3|43|1747|05, 31, 47|
|2026-12-19|[一番くじ Mrs. GREEN APPLE ～SCENT OF WINTER～](mrsgreenapple4.json)|501|0|46|852|—|
|2026-12-21|[一番くじ 鬼滅の刃 ～兄妹の鬼～](kimetsu31.json)|65|47|0|0|全部|
|2026-12-24|[一番くじ 新テニスの王子様 -オレは上に行くよ-](tenipuri4.json)|63|0|46|226|—|
|2026-12-25|[一番くじ Pokémon 30th ANNIVERSARY vol.2（再販売）](pk30th_2-2.json)|142|1|45|578|47|

## 核對與續作

- [一番賞官方公開查詢](https://1kuji.com/shop_lists) 按商品及地區核對。逐商品以官方門市 ID 去重。詳見 coverage.prefectures、coverage.municipalities，未查不視為零。核完依 prefecture_codes_complete，上層 partial 保留相容性。
- 千代田、新宿、澀谷、豐島 12 款都已核完。玩具總動員與 MGA 另完成台東、港、中央、墨田，東京分別 448/2,195 與 373/1,225。賽馬完成島根 35/35、名古屋市 139/139、福岡市 96/96，大阪府 111/505 可接續。門市 64074 保留官方原文重複的福岡県。
- 本輪另核完三款全國官方店。逐款查 [鬼滅](https://1kuji.com/products/kimetsu31)、[生徒会](https://1kuji.com/products/seitokainoana)、[五等分](https://1kuji.com/products/5Hanayome22) 店頭通路與萬代各自的全店公告 [鬼滅](https://bandainamco-am.co.jp/chara_shop/ichibankuji-official-shop/NEWS/all/20261215_2.html)、[生徒会](https://bandainamco-am.co.jp/chara_shop/ichibankuji-official-shop/NEWS/all/20261211.html)、[五等分](https://bandainamco-am.co.jp/chara_shop/ichibankuji-official-shop/NEWS/all/20261214.html)。逐店比對[當期名錄](https://bandainamco-am.co.jp/chara_shop/ichibankuji-official-shop/#contents-shop)正規化店名、地址前七字與門市 ID，每款 65 家。五縣零店依限定店頭通路及完整名錄核對。未從其他品項移植販售或庫存狀態。
- [正式站 JSON](https://1kuji-shops.pages.dev/data/jp-store-listings/index.json) 與 [地圖](https://1kuji-shops.pages.dev/shops) 分開驗證。PR #10 未合併。
