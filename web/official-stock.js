import { loadJson } from './common.js';

const panel = document.querySelector('#official-stock');
const select = panel.querySelector('select');
const search = panel.querySelector('input');
const list = panel.querySelector('ul');
const meta = panel.querySelector('[role=status]');
const source = panel.querySelector('[data-stock-source]');
const dateFormat = new Intl.DateTimeFormat('zh-TW', { timeZone: 'Asia/Tokyo', dateStyle: 'short', timeStyle: 'short' });
const statuses = new Map([['在庫あり', '有貨'], ['残りわずか', '剩不多'], ['在庫なし', '無庫存'],
  ['売り切れ', '售完'], ['売切れ', '售完'], ['完売', '售完'], ['要確認', '請看官方公告']]);
const norm = (value) => value.normalize('NFKC').toLowerCase().trim();
const stores = [];
function render() {
  const store = stores.find((s) => s.id === select.value);
  if (!store) return;
  list.replaceChildren();
  source.href = store.url;
  const age = Date.now() - Date.parse(store.checked_at);
  meta.textContent = !store.checked_at ? '本次未取得這家分店的資料。'
    : '抓取時間：' + dateFormat.format(new Date(store.checked_at)) + ' 日本時間'
      + (store.unavailable || age > 48 * 3600_000 ? '（舊快照，請以官方頁為準）' : '（非即時）');
  const q = norm(search.value);
  const filtered = store.items.filter((item) => !q || norm(item.title + ' ' + (item.id ?? '')).includes(q));
  if (!filtered.length) {
    const row = document.createElement('li');
    row.textContent = '未查到公開庫存紀錄，不代表售完。';
    list.append(row);
    return;
  }
  for (const item of filtered) {
    const row = document.createElement('li');
    row.textContent = item.title + '｜' + (statuses.get(item.status) ?? '未確認')
      + (item.price ? '｜¥' + item.price.toLocaleString('ja-JP') + '／回' : '');
    list.append(row);
  }
}
panel.addEventListener('toggle', async () => {
  if (!panel.open || panel.dataset.loaded) return;
  panel.dataset.loaded = 'true';
  meta.textContent = '載入中…';
  try {
    const data = await loadJson('data/jp-official-stock.json');
    if (!data.shops.length) throw new Error('Empty stock');
    stores.push(...data.shops);
    select.replaceChildren(...stores.map((s) => new Option(s.name, s.id)));
    if (stores.some((s) => s.id === 'nagoyaekimae')) select.value = 'nagoyaekimae';
    select.disabled = search.disabled = false;
    render();
  } catch {
    meta.textContent = '尚未取得本網站的庫存快照，請直接看官方分店庫存。';
    delete panel.dataset.loaded;
  }
});
select.addEventListener('change', render);
search.addEventListener('input', render);
