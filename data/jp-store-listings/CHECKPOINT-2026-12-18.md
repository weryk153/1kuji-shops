# Japan store listings checkpoint — 2026-12-18

Paused at the user's request to restart the same task with GPT-6.3 Astra, medium reasoning. No further official-site queries after that instruction.

## Saved and validated
- Official source: https://1kuji.com/shop_lists (normal product/prefecture/city UI only; no backend requests, cookie replay or proxies).
- Harry Potter: 97 unique product/store-ID listings: Okinawa 59 across all 17 offered municipalities, plus Nagoya Chikusa/Higashi/Nakamura/Naka/Atsuta 38.
- Thoroughbred (jra): 51 unique listings in the same five Nagoya wards, including 25 retailers omitted by the 26-row convenience baseline.
- 148 verified product/store rows total; 98 are additions relative to the two existing convenience baselines. No displayed sold-out status; availability is unknown. Displayed sale/release text is retained verbatim and is not inventory.
- 47/47 prefecture selector counts observed for each product. Harry Potter: 1,117 offered municipalities / 5,015 expected rows. JRA: 1166 offered municipalities / 6,815 expected rows.
- Only Harry Potter Okinawa is complete for all retailer types. Aichi is partial; remaining 45 prefectures for Harry Potter and 46 for JRA have counts only.
- Coordinate values added here come only from each visible official result's Google Maps directions link. Existing baseline rows retain no fabricated coordinates.
- Validated unique IDs, nonempty name/address, 47 prefecture coverage entries, and all 27 read municipality counts equal official displayed expectations.

## Preserved baseline and outstanding work
All jp-convenience-partial files, old data/shops files, lotteries timestamps, Japanese direct-shop stock and Taiwan data are unchanged.
Toy Story and Mrs. GREEN APPLE remain at their original baselines; no new rows were queried for either during this checkpoint.
The 14-day past / 14-day future window anchored on 2026-12-18 is 2026-12-04 through 2027-01-01. Existing schedule.json identifies 19 recent products, including recent re-releases. Only the two products above received new live result reads in this run.
Per-city counts of unread municipalities have not yet been materialized in repository JSON. Full observed selector data and all 148 raw rows are preserved in the ongoing task's browser checkpoint for continuation.

## Municipality-code normalization
Official city values for prefectures 01–09 may be four digits and require left zero-padding when normalizing. Preserve original values for official UI selection. Shizuoka exposes six-digit values (221384 / 221392); do not silently convert them.

## Application/deployment status
Data commits alone do not make picker entries available. web/sources.js still reads only data/lotteries.json and data/shops/<id>.json. scripts/build.sh copies all data directories, but no picker integration, UI change, PR or code merge was performed in this checkpoint.
The production /shops user flow has NOT yet been browser-tested for these new files. Web retrieval of /shops failed; this is not evidence of a production outage.
Next work: persist full municipality inventory, expand verified region/product coverage, implement minimal optional supplementary reader in a separate tested PR, preserve old unmatched rows and timestamps, keep unknown availability unknown, and distinguish unqueried areas from confirmed zero. Test the real production entry independently of repository data delivery.
