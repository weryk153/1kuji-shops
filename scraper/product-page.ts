import { UA } from './session.ts';

// 商品詳細頁 HTML 快取：fetchLotteries 與 fetchSchedule 都要讀同一批頁面，
// 同一輪 scrape 內只抓一次。每次實際連線後停 1 秒節流。
const cache = new Map<string, string>();

// 被 AWS WAF 要求驗證時會回 202 + 空頁，res.ok 仍是 true，要另外判斷
export async function readPage(res: Response, label: string): Promise<string> {
  const waf = res.headers.get('x-amzn-waf-action');
  if (waf) throw new Error(`${label}: blocked by AWS WAF (${waf}, HTTP ${res.status})`);
  if (!res.ok) throw new Error(`${label}: HTTP ${res.status}`);
  return res.text();
}

export async function fetchProductHtml(slug: string): Promise<string> {
  const hit = cache.get(slug);
  if (hit !== undefined) return hit;
  try {
    const res = await fetch(`https://1kuji.com/products/${encodeURIComponent(slug)}`, {
      headers: { 'User-Agent': UA },
    });
    const html = await readPage(res, `detail page ${slug}`);
    cache.set(slug, html);
    return html;
  } finally {
    await sleep(1000);
  }
}

export async function fetchListingHtml(year: number, month: number): Promise<string> {
  try {
    const res = await fetch(`https://1kuji.com/products?sale_month=${month}&sale_year=${year}`, {
      headers: { 'User-Agent': UA },
    });
    return await readPage(res, `listing ${year}-${month}`);
  } finally {
    await sleep(1000);
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}
