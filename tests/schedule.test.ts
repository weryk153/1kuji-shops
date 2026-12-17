import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readPage } from '../scraper/product-page.ts';
import { keepPreviousDetail, assertListings } from '../scraper/fetch-schedule.ts';
import type { ScheduleItem } from '../scraper/types.ts';

const base: ScheduleItem = {
  id: 'a', name_ja: '一番くじ A', category: '一番くじ', image_url: 'new.webp', shop_date: '2026-12-20', online_at: null,
};

test('WAF 驗證回 202 空頁也算 2xx，要明確報錯而不是當成正常頁面', async () => {
  const res = new Response('', { status: 202, headers: { 'x-amzn-waf-action': 'challenge' } });
  await assert.rejects(readPage(res, 'shop_lists'), /shop_lists.*WAF/);
});

test('HTTP 錯誤要報錯，正常頁面回 HTML', async () => {
  await assert.rejects(readPage(new Response('x', { status: 500 }), 'p'), /500/);
  assert.equal(await readPage(new Response('<html>'), 'p'), '<html>');
});

test('詳細頁抓失敗時沿用上次的價格與各賞，清單上的新資料照用', () => {
  const prev: ScheduleItem = {
    ...base, image_url: 'old.webp', shop_date: '2026-12-19', banner_url: 'b.webp', price: 790, stores: 'ローソン',
    prizes: [{ rank: 'A賞', name: 'x', kinds: 1, size: null, image_url: null }],
  };
  const out = keepPreviousDetail(base, prev);
  assert.equal(out.price, 790);
  assert.equal(out.prizes?.length, 1);
  assert.equal(out.stores, 'ローソン');
  assert.equal(out.shop_date, '2026-12-20');
  assert.equal(out.image_url, 'new.webp');
  assert.deepEqual(keepPreviousDetail(base, undefined), base);
});

test('本月清單是空的（改版或被擋）就中止，不覆蓋舊日曆', () => {
  const months = [{ year: 2026, month: 11, count: 17 }, { year: 2026, month: 12, count: 0 }, { year: 2027, month: 1, count: 0 }];
  assert.throws(() => assertListings(months, new Date('2026-12-17T00:00:00Z')), /2026-12/);
  months[1].count = 3;
  assert.doesNotThrow(() => assertListings(months, new Date('2026-12-17T00:00:00Z')));
});
