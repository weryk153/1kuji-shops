// Public BANDAI SPIRITS release calendar. No sessions, shop-stock calls, or online-date inference.
const ORIGIN = 'https://www.bandaispirits.co.jp';

function clean(value) {
  return value.replace(/<[^>]+>/g, '').replace(/&(?:amp|quot|apos|lt|gt|nbsp|#39);/g, (s) => ({
    '&amp;': '&', '&quot;': '"', '&apos;': "'", '&lt;': '<', '&gt;': '>', '&nbsp;': ' ', '&#39;': "'",
  })[s]).trim();
}

export function parseBandaiCalendar(html, month) {
  const heading = html.match(/<h2 class="m_titleA__title">\s*(\d{4})年(\d{2})月発売の商品\s*<\/h2>/);
  if (!heading || heading[1] + '-' + heading[2] !== month) throw new Error('Bandai calendar month did not match ' + month);
  const header = /<h3 class="m_titleB__title">([\s\S]*?)<\/h3>/g;
  const days = [...html.matchAll(header)];
  const items = [];
  for (let i = 0; i < days.length; i++) {
    const day = clean(days[i][1]).match(/^(\d{4})年(\d{2})月(\d{2})日$/);
    if (!day || day[1] + '-' + day[2] !== month) continue;
    const dayHtml = html.slice(days[i].index + days[i][0].length, days[i + 1]?.index);
    const cards = dayHtml.split(/<div class="m_cardA">/).slice(1);
    for (const card of cards) {
      const link = card.match(/<a href="([^"]+)" class="m_cardA__link"/);
      const title = clean(card.match(/<div class="m_cardA__title">([\s\S]*?)<\/div>/)?.[1] ?? '');
      const img = clean(card.match(/<img src="([^"]+)"/)?.[1] ?? '');
      const yen = clean(card.match(/<div class="m_cardA__price">([\s\S]*?)<\/div>/)?.[1] ?? '').match(/1回\s*([\d,]+)円/);
      if (!link || !/^一番くじ/.test(title) || /ONLINE限定|オンライン限定/i.test(title)) continue;
      const product = new URL(clean(link[1]), ORIGIN);
      const id = product.searchParams.get('prd_id');
      if (product.origin !== ORIGIN || product.pathname !== '/products/search/detail.php' || !id || !/^[A-Za-z0-9_-]+$/.test(id)) continue;
      const launch = [day[1], day[2], day[3]].join('-');
      const date = new Date(launch);
      if (isNaN(+date) || date.toISOString().slice(0, 10) !== launch) continue;
      items.push({ id, name_ja: title, category: title.startsWith('一番くじちょこっと') ? '一番くじちょこっと' : '一番くじ',
        image_url: /^https:\/\/assets\.1kuji\.com\//.test(img) ? img : '', shop_date: launch,
        online_at: null, price: yen ? Number(yen[1].replace(/,/g, '')) : null });
    }
  }
  return items;
}

export function mergeBandaiCalendar(previous, incoming, months, now) {
  if (!Array.isArray(previous.items) || !Array.isArray(previous.months) || !previous.scraped_at) throw new Error('Missing previous schedule; refusing to replace it');
  if (!incoming.length) throw new Error('No dated Ichiban Kuji releases found; keeping previous schedule');
  const byId = new Map(previous.items.map((item) => [item.id, item]));
  const daysById = new Map();
  for (const row of incoming) {
    if (!daysById.has(row.id)) daysById.set(row.id, new Set());
    daysById.get(row.id).add(row.shop_date);
  }
  for (const row of incoming) {
    if (daysById.get(row.id).size !== 1) continue; // Do not collapse multiple release instances.
    const old = byId.get(row.id);
    if (!old) {
      if (previous.items.some((p) => p.id !== row.id && p.shop_date === row.shop_date && p.name_ja === row.name_ja)) continue;
      byId.set(row.id, row);
    } else {
      // A mismatch could be a reprint rather than a moved release; keep the earlier detailed record.
      if (old.shop_date !== null && old.shop_date !== row.shop_date) {
        console.warn('Bandai date differs for ' + row.id + '; keeping existing release date for review');
        continue;
      }
      // An existing online-only record is stronger than the corporate calendar.
      if (old.shop_date === null && old.online_at) continue;
      byId.set(row.id, {
        ...old, shop_date: row.shop_date, image_url: old.image_url || row.image_url,
        price: row.price ?? old.price ?? null,
      });
    }
  }
  return {
    ...previous, months: [...new Set([...previous.months, ...months])].sort(),
    bandai_calendar_checked_at: now.toISOString(), // original scraped_at still dates the detailed data
    items: [...byId.values()].sort((a, b) => (a.shop_date ?? a.online_at ?? '9999').localeCompare(b.shop_date ?? b.online_at ?? '9999')),
  };
}

export async function checkBandaiCalendar(previous, now = new Date(), fetchPage = fetch) {
  const jst = new Date(now.getTime() + 9 * 3600_000);
  const months = [0, 1].map((offset) => new Date(Date.UTC(jst.getUTCFullYear(), jst.getUTCMonth() + offset, 1)).toISOString().slice(0, 7));
  const rows = [];
  const parsed = [];
  for (const month of months) {
    const [year, mm] = month.split('-');
    const url = ORIGIN + '/products/calendar/?category=4&month_frm=' + mm + '&year_frm=' + year;
    const response = await fetchPage(url, { signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw new Error('Bandai calendar returned HTTP ' + response.status + ' for ' + month);
    const list = parseBandaiCalendar(await response.text(), month);
    if (list.length) parsed.push(month);
    rows.push(...list);
  }
  return mergeBandaiCalendar(previous, rows, parsed, now);
}
