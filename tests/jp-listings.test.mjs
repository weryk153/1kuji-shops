import assert from 'node:assert/strict';
import { pickSource } from '../web/sources.js';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

test('partial Japan listings preserve the old catalog, links and freshness', async (t) => {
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
  const listings = groups.find((g) => g[1] === 'Partial listings')[2];
  for (const l of listings) {
    assert.equal(source.card(l).moreHref, 'kuji?id=' + l.listingId);
    const rows = await source.loadShops(l.id, l);
    assert.equal(rows.length, l.read_total);
    assert.equal(new Set(rows.map((r) => r.shop_id)).size, rows.length);
    assert.ok(rows.every((r) => r.name && r.address && r.shop_id && (r.sellout_flag === 1) === (r.availability === 'sold_out')));
    const { coverage } = await read('data/jp-store-listings/' + l.listingId + '.json');
    assert.equal(new Set(coverage.prefectures.map((p) => p.prefecture_code)).size, 47);
    for (const city of coverage.municipalities) {
      assert.equal(rows.filter((r) => r.city_code === city.city_code).length, city.read_total);
      assert.equal(city.expected_total - city.read_total, city.missing_rows);
    }
  }
  offline = true;
  assert.deepEqual((await source.load()).lotteries, original.lotteries);
});
