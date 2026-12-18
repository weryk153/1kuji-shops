import assert from 'node:assert/strict';
import { pickSource, listingArea, listingScope } from '../web/sources.js';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('December Japan listings preserve the old catalog, links and freshness', async (t) => {
  const read = async (path) => JSON.parse(await readFile(new URL('../' + path, import.meta.url), 'utf8'));
  const original = await read('data/lotteries.json');
  const oldFetch = globalThis.fetch;
  const oldDocument = globalThis.document;
  t.after(() => { globalThis.fetch = oldFetch; globalThis.document = oldDocument; });
  globalThis.document = { body: { dataset: {} } };
  let offline = false;
  globalThis.fetch = async (path) => {
    if (offline && path.includes('jp-store-listings')) throw Error('missing supplement');
    return { ok: true, json: () => read(path) };
  };
  const source = pickSource();
  const result = await source.load();
  assert.deepEqual(result.lotteries.filter((l) => !l.listingId), original.lotteries);
  assert.equal(result.checkedAt.toISOString(), new Date(original.scraped_at).toISOString());
  const groups = source.pickerGroups(result.lotteries);
  const listings = groups.find((g) => g[1] === 'Store listings')[2];
  assert.equal(listings.length, 12);
  for (const l of listings) {
    assert.equal(source.card(l).moreHref, 'kuji?id=' + l.listingId);
    const { shops: rows, coverage } = await source.loadShops(l.id, l);
    assert.equal(rows.length, l.read_total);
    assert.equal(new Set(rows.map((r) => r.shop_id)).size, rows.length);
    assert.ok(rows.every((r) => r.name && r.address && r.shop_id && (r.sellout_flag === 1) === (r.availability === 'sold_out')));
    assert.equal(source.card(l).pill.text, listingScope(coverage));
    const area = (code) => listingArea(coverage, code, code, rows.filter(r => r.prefecture_code === code), new Set());
    if (l.listingId === 'ranma3') assert.match(area('03').status, /已確認 0\/0/);
    if (l.listingId === 'jra') assert.equal(listingScope(coverage), '全國完整');
    if (l.listingId === 'disney_toy9') {
      assert.match(source.searchBlob(l), /玩具總動員/);
      assert.ok(area('13').shops.every(s => s.name && s.address));
      assert.ok(area('23').shops.some(s => !Number.isFinite(s.lat)));
    }
    for (const p of coverage.prefectures) {
      if (p.status === 'not_checked') assert.match(area(p.prefecture_code).status, /尚未查核/);
      if (p.status === 'counts_only') assert.match(area(p.prefecture_code).status, /明細尚未核對/);
    }
    assert.equal(new Set(coverage.prefectures.map((p) => p.prefecture_code)).size, 47);
    for (const city of coverage.municipalities) {
      assert.equal(rows.filter((r) => r.city_code === city.city_code).length, city.read_total);
      assert.equal(city.expected_total - city.read_total, city.missing_rows);
    }
  }
  offline = true;
  assert.deepEqual((await source.load()).lotteries, original.lotteries);
});
