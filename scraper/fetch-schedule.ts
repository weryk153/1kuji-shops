import { fetchListingHtml, fetchProductHtml } from './product-page.ts';
import { parseListing, parseDetail } from './parse-products.ts';
import type { ScheduleFile, ScheduleItem } from './types.ts';

// 抓 [上個月, 本月, 下個月, 下下個月] 的發售清單（JST 月份），再逐一解析詳細頁
export function scheduleMonths(now: Date, before = 1, after = 2): Array<{ year: number; month: number }> {
  const jst = new Date(now.getTime() + 9 * 3600_000);
  const y = jst.getUTCFullYear();
  const m = jst.getUTCMonth(); // 0-based
  const out = [];
  for (let d = -before; d <= after; d++) {
    const t = new Date(Date.UTC(y, m + d, 1));
    out.push({ year: t.getUTCFullYear(), month: t.getUTCMonth() + 1 });
  }
  return out;
}

// 詳細頁這次沒抓到：清單上的欄位用新的，價格 / 各賞沿用上次
export function keepPreviousDetail(it: ScheduleItem, prev: ScheduleItem | undefined): ScheduleItem {
  if (!prev) return it;
  const { banner_url, price, stores, prizes } = prev;
  return { ...it, banner_url, price, stores, prizes };
}

// 本月不可能沒有商品；空的代表頁面改版或被擋，寧可不更新也不要蓋掉舊日曆
export function assertListings(months: Array<{ year: number; month: number; count: number }>, now: Date): void {
  const [cur] = scheduleMonths(now, 0, 0);
  const hit = months.find((m) => m.year === cur.year && m.month === cur.month);
  if (!hit?.count) throw new Error(`no items in ${cur.year}-${cur.month} listing, keep previous schedule`);
}

export async function fetchSchedule(now: Date, previous: ScheduleItem[] = []): Promise<ScheduleFile> {
  const months = scheduleMonths(now);
  const counts: Array<{ year: number; month: number; count: number }> = [];
  const items: ScheduleItem[] = [];
  const seen = new Set<string>();
  for (const { year, month } of months) {
    const html = await fetchListingHtml(year, month);
    const list = parseListing(html);
    console.log(`  -> ${year}-${month}: ${list.length} items`);
    counts.push({ year, month, count: list.length });
    for (const it of list) {
      if (seen.has(it.id)) continue;
      seen.add(it.id);
      items.push(it);
    }
  }
  assertListings(counts, now);

  // 詳細頁單篇失敗不影響日曆，沿用上次的價格 / 各賞
  const prevById = new Map(previous.map((i) => [i.id, i]));
  for (const [idx, it] of items.entries()) {
    try {
      const d = parseDetail(await fetchProductHtml(it.id));
      it.banner_url = d.banner_url;
      it.price = d.price;
      it.stores = d.stores;
      it.prizes = d.prizes;
    } catch (err) {
      console.warn(`  ! ${(err as Error).message}`);
      items[idx] = keepPreviousDetail(it, prevById.get(it.id));
    }
  }
  items.sort((a, b) => (a.shop_date ?? a.online_at ?? '9999').localeCompare(b.shop_date ?? b.online_at ?? '9999'));
  return {
    scraped_at: now.toISOString(),
    months: months.map(({ year, month }) => `${year}-${String(month).padStart(2, '0')}`),
    items,
  };
}
