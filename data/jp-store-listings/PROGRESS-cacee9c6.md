# 日本店頭販售門市進度 | 2026-12-18 JST

承接 [80c928e5](PROGRESS-80c928e5.md)，本批資料截至 [cacee9c6](https://github.com/weryk153/1kuji-shops/commit/cacee9c6d00367b8703ec968b3f883ac0ba868a5)。限 2026-12-11 至 12-25 的日本店頭發售及再販。歷史索引保留 19 款 15,777 筆，以下只統計期間內 12 款。

新增 3,597 筆，從 11,694 增至 15,291 筆。跨商品共 13,003 個門市 ID，47 都道府縣均有明細。累計完成 1,848 組商品與市區町村、238/564 組商品與都道府縣。35 組已知尚缺 5,824 筆，另 291 組無完整預期數，無法推算全國總缺口。

## 本輪完成的地區

|[玩具總動員](https://1kuji.com/shop_lists?product_id=disney_toy9) 12/19|新增市區町村|新增門市|已讀／預期|
|---|---:|---:|---:|
|大阪|45|642|1,120/1,120|
|福岡|60|622|934/934|
|東京|35|1,296|2,195/2,195|
|北海道|121|630|883/883|

四地已補齊 3,190 筆。加上愛知及京都，六地 6,384/6,384。另已完成秋田、鳥取、沖繩，其餘 38 地總數未知。

[サラブレッド 第1R](https://1kuji.com/shop_lists?product_id=jra) 12/18 新增 101 個市町村、407 筆。山形 49、石川 60、福井 54、山梨 49、高知 39、佐賀 46、長崎 58、宮崎 52 均逐市町核清。全國已讀 2,798/6,815。

## 續查清單

|商品|明細|完整都道府縣|有預期數且未完成的縣數|已知缺筆|總數未知的縣數|
|---|---:|---:|---:|---:|---:|
|[gkmas07](gkmas07.json)|92|1|1|332|45|
|[konjiki-no-gash](konjiki-no-gash.json)|525|12|0|0|35|
|[pk30th_1-2](pk30th_1-2.json)|119|1|1|671|45|
|[seitokainoana](seitokainoana.json)|65|47|0|0|0|
|[5Hanayome22](5Hanayome22.json)|65|47|0|0|0|
|[ranma3](ranma3.json)|65|47|0|0|0|
|[jra](jra.json)|2798|16|31|4017|0|
|[disney_toy9](disney_toy9.json)|6754|9|0|0|38|
|[mrsgreenapple4](mrsgreenapple4.json)|4435|7|0|0|40|
|[kimetsu31](kimetsu31.json)|65|47|0|0|0|
|[tenipuri4](tenipuri4.json)|147|2|1|226|44|
|[pk30th_2-2](pk30th_2-2.json)|161|2|1|578|44|

按 coverage.municipalities 的 missing_rows > 0 續查，跳過已完成市町。賽馬下一批可先查奈良 61、和歌山 61、岩手 62、山口 65、德島 65。總數未知的地區要先查商品與都道府縣選單。已查無門市、未查及未公布沿用原狀，空白不推為零。四款已覆蓋 47 縣，依 coverage 計算，索引沿用 partial 標籤。

## 查核與部署

使用一番賞官網公開表單逐市町查核結果標題、預期數、明細數、門市 ID、店名、地址及路線座標（四位小數）。依官方分組，保留福岡須惠町與須恵町異體字、佐賀重複縣名與空格、三川町門市 1011449 的「東田川群」原文。本批未見明示完売，4 筆「販売中」只保存原文。所有新增紀錄的可售狀態均為未知。販售名單不提供即時庫存。

GitHub 讀回核對 12 款索引、筆數、商品內 ID 唯一性及兩份更新檔的原有門市與日期。正式站[索引](https://1kuji-shops.pages.dev/data/jp-store-listings/index.json)、[玩具總動員](https://1kuji-shops.pages.dev/data/jp-store-listings/disney_toy9.json)與[賽馬](https://1kuji-shops.pages.dev/data/jp-store-listings/jra.json)完整 JSON 讀回雜湊與 GitHub 相符。首次部署核對仍缺山形，更新後已確認 15,291 筆，兩款分別 6,754 與 2,798 筆。

[找店地圖](https://1kuji-shops.pages.dev/shops) 顯示最後更新 2026-12-07 10:05 JST。實測搜尋「トイ・ストーリー」「サラブレッド」均無符合結果。地圖尚未接入補充名單，[PR #10](https://github.com/weryk153/1kuji-shops/pull/10) 保持開啟且未合併。
