import test from 'node:test';
import assert from 'node:assert/strict';
import { parseShopIndex, parseShopStock, mergeShopResult } from '../scraper/bandai-shop-stock.mjs';

const row = (status, title = '一番くじ テスト &amp; 新作') => '<div class="item"><a href="https://1kuji.com/products/demo"><h3 class="item_name">' + title + '</h3></a><p class="item_price">1回 <b>1,080</b>円</p><p class="item_stock">在庫: <i class="status">' + status + '</i></p></div></li>';
const page = (content) => '<h1 class="wm-h1">名古屋駅前店の在庫情報</h1><div class="item_1kujiList">' + content;
test('discovers only branch links and deduplicates', () => {
  const base = '/chara_shop/ichibankuji-official-shop/NEWS/';
  const x = '<a href="' + base + 'nagoyaekimae/">名古屋駅前店</a>';
  assert.deepEqual(parseShopIndex(x + x + '<a href="' + base + 'all/">一覧</a>').map((s) => s.id), ['nagoyaekimae']);
});
test('parses exact stock, preserves unknown, and ignores announcements outside explicit rows', () => {
  const results = parseShopStock('<p>【売り切れ情報】テスト</p>' + page(row('在庫あり') + row('完売', '別の商品') + row('発売予定', '未発売')));
  assert.deepEqual(results, [
    { id: 'demo', title: '一番くじ テスト & 新作', price: 1080, status: '在庫あり' },
    { id: 'demo', title: '別の商品', price: 1080, status: '完売' },
  ]);
  assert.equal(parseShopStock(page(row('在庫あり') + row('完売')))[0].status, '要確認');
  assert.throws(() => parseShopStock(page(row('近日発売'))), /No explicit/);
  assert.throws(() => parseShopStock('<h1>Access denied</h1>'), /Not a branch/);
});
test('retains previous timestamp and rows if a branch fails', () => {
  const previous = { checked_at: '2026-12-17T00:00:00Z', items: [{ status: '在庫あり' }] };
  const out = mergeShopResult({ id: 'x' }, previous, null, '2026-12-18T00:00:00Z');
  assert.equal(out.checked_at, previous.checked_at);
  assert.deepEqual(out.items, previous.items);
  assert.equal(out.unavailable, true);
});

test('reads manual tables by header; treats dashes as unknown and cross marks as sold out', () => {
  const table = '<table><thead><tr><th><span>商品名</span></th><th>備考</th><th>在庫状況</th></tr></thead><tbody>' +
    '<tr><td><a href="https://1kuji.com/products/new1">一番くじ A</a></td><td></td><td>〇</td></tr>' +
    '<tr><td>一番くじ B</td><td></td><td><strong>✕</strong></td></tr>' +
    '<tr><td>一番くじ C</td><td>12/26</td><td>ー</td></tr>' +
    '<tr><td>一番くじ D</td><td>備考</td><td>△</td></tr>' +
    '</tbody></table>';
  assert.deepEqual(parseShopStock(page(table)).map((it) => [it.id, it.title, it.status, it.price]), [
    ['new1', '一番くじ A', '在庫あり', null],
    [null, '一番くじ B', '売り切れ', null],
  ]);
});
