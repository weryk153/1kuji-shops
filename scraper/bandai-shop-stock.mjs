export const ROOT = 'https://bandainamco-am.co.jp/chara_shop/ichibankuji-official-shop/NEWS/';
export const INDEX = ROOT + 'all/stock/';
const clean = (s) => s.replace(/<[^>]*>/g, '').replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, (e) => ({
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ',
})[e]).trim();

export function parseShopIndex(html) {
  const byId = new Map();
  for (const [, id, label] of html.matchAll(/<a\s+href="\/chara_shop\/ichibankuji-official-shop\/NEWS\/([a-z0-9-]+)\/"[^>]*>([^<]+)<\/a>/gi)) {
    const name = clean(label);
    if (id === 'all' || !name.endsWith('店')) continue;
    byId.set(id, { id, name, url: ROOT + id + '/stock/' });
  }
  return [...byId.values()];
}

export function parseShopStock(html) {
  if (!/<h1\b[^>]*>[^<]*の在庫情報\s*<\/h1>/.test(html)) throw new Error('Not a branch stock page');
  const cards = html.split(/<div class="item_1kujiList">/).slice(1);
  const stock = new Map();
  for (const card of cards) {
    const rows = card.split(/<div class="item">/).slice(1);
    for (const row of rows) {
      const title = clean(row.match(/<h3 class="item_name">([^<]+)<\/h3>/)?.[1] ?? '');
      const status = clean(row.match(/<p class="item_stock">[^<]*<i\b[^>]*>([^<]+)<\/i>/)?.[1] ?? '');
      if (!title || !['在庫あり', '残りわずか', '在庫なし', '売り切れ', '売切れ', '完売'].includes(status)) continue;
      const id = row.match(/href="https:\/\/1kuji\.com\/products\/([a-z0-9_-]+)(?:[?#/"])/i)?.[1] ?? null;
      const price = Number((row.match(/<p class="item_price">[^<]*<b>([\d,]+)<\/b>/)?.[1] ?? '').replace(/,/g, '')) || null;
      const key = title;
      if (stock.has(key) && stock.get(key).status !== status) {
        stock.set(key, { id, title, price, status: '要確認' });
      } else if (!stock.has(key)) stock.set(key, { id, title, price, status });
    }
  }
  // Some branches publish a manual table instead of the product-card listing.
  if (!stock.size) {
    for (const [table] of html.matchAll(/<table\b[^>]*>[\s\S]*?<\/table>/gi)) {
      const head = table.match(/<thead\b[^>]*>([\s\S]*?)<\/thead>/i)?.[1] ?? '';
      const names = [...head.matchAll(/<th\b[^>]*>([\s\S]*?)<\/th>/gi)].map((m) => clean(m[1]));
      const product = names.indexOf('商品名');
      const availability = names.indexOf('在庫状況');
      if (product < 0 || availability < 0) continue;
      for (const [, row] of table.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)) {
        const cells = [...row.matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map((m) => m[1]);
        const nameCell = cells[product] ?? '';
        const title = clean(nameCell);
        const symbol = clean(cells[availability] ?? '');
        const status = /^[〇○◯]$/.test(symbol) ? '在庫あり'
          : /^[×✕✖]$/.test(symbol) ? '売り切れ'
          : /^[△▲]$/.test(symbol) && /[△▲]\s*→\s*残りわずか/.test(clean(html)) ? '残りわずか' : null;
        if (!/^一番くじ/.test(title) || !status) continue;
        const id = nameCell.match(/href="https:\/\/1kuji\.com\/products\/([a-z0-9_-]+)(?:[?#/"])/i)?.[1] ?? null;
        const old = stock.get(title);
        stock.set(title, { id, title, price: null, status: old && old.status !== status ? '要確認' : status });
      }
    }
  }
  if (!stock.size) throw new Error('No explicit stock rows; preserve previous data');
  return [...stock.values()];
}

export function mergeShopResult(shop, previous, result, checkedAt) {
  if (Array.isArray(result) && result.length) return { ...shop, checked_at: checkedAt, items: result };
  return { ...shop, checked_at: previous?.checked_at ?? null, items: previous?.items ?? [], unavailable: true };
}
