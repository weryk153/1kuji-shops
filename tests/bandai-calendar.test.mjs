import assert from 'node:assert/strict';
import test from 'node:test';
import { checkBandaiCalendar, mergeBandaiCalendar, parseBandaiCalendar } from '../scraper/bandai-calendar.mjs';
const card = (id, title = '一番くじ テスト &amp; A') =>
  '<div class="m_cardA"><a href="/products/search/detail.php?prd_id=' + id + '&amp;grp_id=9999" class="m_cardA__link"></a><img src="https://assets.1kuji.com/a.webp"><div class="m_cardA__title">' + title + '</div><div class="m_cardA__price">1回1,080円</div></div>';
const html = (y, m, body) => '<h2 class="m_titleA__title">' + y + '年' + m + '月発売の商品</h2>' + body;
const day = (n, content) => '<h3 class="m_titleB__title">' + n + '</h3>' + content;
const previous = { scraped_at: '2026-12-07T01:00:00Z', months: ['2026-12'], items: [
  { id: 'existing', name_ja: 'original', shop_date: '2026-12-18', online_at: '2026-12-22T10:00:00+09:00', prizes: [{ rank: 'A賞' }], stores: 'old', price: 790 },
  { id: 'old-reprint', name_ja: 'reprint', shop_date: '2026-12-22', price: 400 },
  { id: 'online', name_ja: 'online', shop_date: null, online_at: '2026-12-18T10:00:00+09:00' },
] };
const now = new Date('2026-12-17T12:00:00Z');
test('parses official ids, dates and supported prices but not ONLINE-only or a different month', () => {
  const sample = html(2026, '12', day('2026年12月18日', card('existing') + card('ignore', '一番くじ ONLINE限定')));
  const [row] = parseBandaiCalendar(sample, '2026-12');
  assert.deepEqual([row.id, row.shop_date, row.price, row.name_ja, row.online_at], ['existing', '2026-12-18', 1080, '一番くじ テスト & A', null]);
  assert.equal(parseBandaiCalendar(sample, '2026-12').length, 1);
  assert.throws(() => parseBandaiCalendar(sample, '2027-01'), /month/);
});
test('adds releases without dropping previous prizes, unmatched entries, or source dates', () => {
  const incoming = parseBandaiCalendar(html(2026, '12', day('2026年12月18日', card('existing') + card('online') + card('new'))), '2026-12');
  const next = mergeBandaiCalendar(previous, incoming, ['2026-12'], now);
  const map = Object.fromEntries(next.items.map((row) => [row.id, row]));
  assert.equal(next.scraped_at, previous.scraped_at);
  assert.equal(next.bandai_calendar_checked_at, now.toISOString());
  assert.equal(map.existing.price, 1080);
  assert.deepEqual(map.existing.prizes, previous.items[0].prizes);
  assert.equal(map.existing.online_at, previous.items[0].online_at);
  assert.equal(map.existing.stores, 'old');
  assert.equal(map.online.shop_date, null);
  assert.equal(map['old-reprint'].price, 400);
  assert.equal(map.new.online_at, null);
});
test('does not turn distinct release instances into one date, or publish an empty calendar', () => {
  const incoming = [{id:'x',shop_date:'2026-12-18'}, {id:'x',shop_date:'2026-12-19'}];
  assert.deepEqual(mergeBandaiCalendar(previous, incoming, ['2026-12'], now).items, previous.items.slice().sort((a,b)=>(a.shop_date??a.online_at).localeCompare(b.shop_date??b.online_at)));
  assert.throws(() => mergeBandaiCalendar(previous, [], [], now), /keeping previous/);
});
test('uses JST month boundaries and fails closed on HTTP denial', async () => {
  const pivot = new Date('2026-12-31T16:00:00Z');
  await assert.rejects(checkBandaiCalendar(previous, pivot, async (url) => {
    assert.match(url, /month_frm=01&year_frm=2027/);
    return new Response('', {status:403});
  }), /HTTP 403/);
});
