# 2026-12-18 日本店頭販售名單

承接 [084048af](PROGRESS-084048af.md)。截至 7ab6f67c，19 款、1,881 筆商品與門市組合、1,504 家不同門市。47 縣有明細，77 / 893 組商品與縣核完，289 組商品與市町核完。千代田區 19 款合計 373 筆，已全核對。未查範圍仍有 816 組商品與縣。

| 提交 | 新增明細 | 累計 | 有明細縣 | 完整商品與縣 | 已知缺口下限 |
| --- | ---: | ---: | ---: | ---: | ---: |
| 071b8bcf | 0 | 1701 | 47 | 77 | 17112 |
| ec84bbe9 | 23 | 1724 | 47 | 77 | 17310 |
| fa008f4b | 13 | 1737 | 47 | 77 | 17297 |
| d2b42c4e | 26 | 1763 | 47 | 77 | 17271 |
| 5c442381 | 49 | 1812 | 47 | 77 | 17222 |
| 7ab6f67c | 69 | 1881 | 47 | 77 | 19052 |

## 亂馬全國查核

[小學館](https://websunday.net/100459/) 列出店頭通路僅為一番くじ公式ショップ，另有 ONLINE。[萬代公告](https://bandainamco-am.co.jp/chara_shop/ichibankuji-official-shop/NEWS/all/20261215.html) 說明全店販售。12 月 18 日將[全國店舖名錄](https://bandainamco-am.co.jp/chara_shop/ichibankuji-official-shop/#contents-shop) 展開到底，共 65 個不同店名，含當日新開小田原店。比對方式見 ranma3.json 的 coverage.directory_crosscheck。原有 65 筆全部匹配。岩手、山梨、奈良、高知、鹿兒島無官方店，故交叉確認零家，無需再查空選單。保留 PR #10 相容的 partial 載入標籤，全國完成狀態見 nationwide_complete 及 47 個 prefecture_codes_complete。

## 未讀範圍

[官方查詢頁](https://1kuji.com/shop_lists) 依商品選擇都道府縣、市町後逐店查核。此次新增大阪與愛知的金色のガッシュ！！預期 221 筆，以及東京 MGA 與寶可夢再販 vol.2 預期 1,899 筆，所以已知缺口增加。JRA 全國尚缺 6,733、Harry Potter 尚缺 4,900、原九款東京尚缺 5,407、金色のガッシュ！！大阪尚缺 71、愛知 111、東京 MGA 1,181、東京寶可夢 vol.2 再販 649。其他未知範圍未納入下限。

下批可從各商品 coverage.municipalities 中 counts_only 的新宿、澀谷、豐島等區接續，跳過 complete。僅明示完売記為售罄。資料並非即時庫存，網站接入仍由 PR #10 處理。
