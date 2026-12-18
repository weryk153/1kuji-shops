# 日本店頭販售名單 | 2026-12-19 JST

承接 [d7b00bd3](PROGRESS-d7b00bd3.md) 與 0e528162。本批固定 2026-12-11 至 12-25 日本實體發售及再販 12 款，與每日滾動範圍分開。40,203 → 43,279 筆（+3,076），跨品項 29,744 個官方門市 ID。全國完成 8 款。商品 × 都道府縣完整 424 → 438 / 564，商品 × 市區町村完整 5,911 → 6,247。歷史索引 19 款共 43,765 筆。

[Mrs. GREEN APPLE ～SCENT OF WINTER～](https://1kuji.com/shop_lists?product_id=mrsgreenapple4) 本輪新增 14 縣、336 個市區町村。5,727 → 8,803 / 13,202 筆，25 / 47 縣完成。官方表單按市區町村比對結果數及店名、地址、官方 ID 與路線座標（四位小數），按商品與官方 ID 去重。新增資料沒有官方明示完売，庫存未知。保留原列及日期。

## 各批次

千葉與神奈川補齊後，c158d238 新存其餘 34 縣 856 個市區町村的官方預期數，增加 6,068 筆已知缺額。全國共 1,494 個列有店舖的市區町村。選單數量不算門市明細。

|提交|正式找店地圖|市區町村|新增|12 款累計|當時已知缺額|
|---|---|---:|---:|---:|---:|
|ee17580e|[千葉県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=12)|51|525|40728|882|
|dc056779|[神奈川県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=14)|56|882|41610|0|
|f1ae5a38|[福井県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=18)|14|109|41719|5959|
|5042019a|[石川県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=17)|13|98|41817|5861|
|14eee83c|[富山県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=16)|14|168|41985|5693|
|802bf89e|[佐賀県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=41)|17|76|42061|5617|
|9f0e9328|[長崎県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=42)|16|126|42187|5491|
|c1d8e287|[宮崎県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=45)|16|107|42294|5384|
|ad1c4f8a|[大分県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=44)|17|198|42492|5186|
|5b1efde7|[熊本県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=43)|33|161|42653|5025|
|b4e48c3b|[鹿児島県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=46)|24|198|42851|4827|
|a71172e9|[三重県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=24)|21|136|42987|4691|
|1cc2c9a5|[滋賀県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=25)|18|141|43128|4550|
|71af223b|[和歌山県](https://1kuji-shops.pages.dev/shops?lottery=listings-mrsgreenapple4&prefecture=30)|26|151|43279|4399|

## 續查

先從靜岡縣 22101 静岡市葵区（21 家）開始，再接山梨、長野、岐阜。剩餘 627 個市區町村共 4,399 家已知缺額。兩款寶可夢再販各 36 縣與玩具總動員 32 縣共 104 組分母未知，不計零。

|縣|市區町村|缺額|首個市區町村|
|---|---:|---:|---|
|青森県|31|268|02201 青森市|
|岩手県|29|177|03201 盛岡市|
|宮城県|33|262|04101 仙台市青葉区|
|秋田県|23|172|05201 秋田市|
|山形県|21|102|06201 山形市|
|福島県|33|154|07201 福島市|
|茨城県|38|201|08201 水戸市|
|栃木県|22|187|09201 宇都宮市|
|群馬県|29|228|10201 前橋市|
|埼玉県|68|605|11101 さいたま市西区|
|新潟県|31|217|15101 新潟市北区|
|山梨県|22|122|19201 甲府市|
|長野県|42|168|20201 長野市|
|岐阜県|33|166|21201 岐阜市|
|静岡県|34|266|22101 静岡市葵区|
|島根県|14|134|32201 松江市|
|岡山県|28|240|33101 岡山市北区|
|山口県|16|131|35201 下関市|
|徳島県|21|133|36201 徳島市|
|香川県|16|129|37201 高松市|
|愛媛県|18|203|38201 松山市|
|高知県|25|134|39201 高知市|

## 發布核對

讀回 main 71af223b 索引與 12 款資料。比對原列、來源與日期、每款官方 ID 唯一性及逐市區完整數量。正式地圖實測千葉 525/525、神奈川 882/882、鹿兒島 198/198、和歌山 151/151，石川首次載入失敗，重載後 98/98。正式站與 main 重新序列化校驗值如下。

- [index.json](https://1kuji-shops.pages.dev/data/jp-store-listings/index.json) 965090454
- [mrsgreenapple4.json](https://1kuji-shops.pages.dev/data/jp-store-listings/mrsgreenapple4.json) 473118534
