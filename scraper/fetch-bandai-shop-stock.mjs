import { readFile, rename, writeFile } from 'node:fs/promises';
import { setTimeout as delay } from 'node:timers/promises';
import { INDEX, mergeShopResult, parseShopIndex, parseShopStock } from './bandai-shop-stock.mjs';

const path = 'data/jp-official-stock.json';
const checkOnly = process.argv.includes('--check');
const ids = checkOnly ? process.argv.slice(3) : [];
let previous = {};
try {
  const snapshot = JSON.parse(await readFile(path, 'utf8'));
  if (!Array.isArray(snapshot.shops)) throw new Error('Invalid existing official stock snapshot');
  previous = Object.fromEntries(snapshot.shops.map((shop) => [shop.id, shop]));
} catch (e) { if (e.code !== 'ENOENT') throw e; }

class AccessDenied extends Error {}
async function read(url) {
  const r = await fetch(url, { signal: AbortSignal.timeout(18000), redirect: 'error' });
  if ([403, 429, 503].includes(r.status)) throw new AccessDenied('HTTP ' + r.status + '; stop without replacing stock');
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.text();
}

const locations = parseShopIndex(await read(INDEX));
if (locations.length < 10 || locations.length > 100) throw new Error('Unexpected official index size: ' + locations.length);
const selected = ids.length ? locations.filter((shop) => ids.includes(shop.id)) : locations;
if (!selected.length) throw new Error('No matching branches');
const shops = [];
for (const shop of selected) {
  await delay(850);
  try {
    const stock = parseShopStock(await read(shop.url));
    shops.push(mergeShopResult(shop, previous[shop.id], stock, new Date().toISOString()));
    console.log(shop.id, stock.length, 'listed items');
  } catch (e) {
    if (e instanceof AccessDenied) throw e;
    console.warn(shop.id, e.message);
    shops.push(mergeShopResult(shop, previous[shop.id], null, null));
  }
}
const ok = shops.filter((shop) => !shop.unavailable).length;
console.log('Verified ' + ok + '/' + shops.length + ' public branch pages');
if (!ok || (!checkOnly && ok < shops.length / 2)) throw new Error('Insufficient coverage; preserving previous snapshot');
if (!checkOnly) {
  await writeFile(path + '.tmp', JSON.stringify({ collected_at: new Date().toISOString(), shops }) + '\n');
  await rename(path + '.tmp', path);
}
