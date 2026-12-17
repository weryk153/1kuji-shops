// 日本發售日曆：只用 1kuji.com 的 /products 頁面（不需 session，也不碰被擋的 /shop_lists）。
// 用法：npm run scrape:schedule
import { readFile, writeFile } from 'node:fs/promises';
import { fetchSchedule } from './fetch-schedule.ts';
import type { ScheduleFile } from './types.ts';

const PATH = 'data/schedule.json';

async function main() {
  let prev: ScheduleFile | null = null;
  try { prev = JSON.parse(await readFile(PATH, 'utf8')); } catch { /* 第一次跑 */ }
  const next = await fetchSchedule(new Date(), prev?.items);
  await writeFile(PATH, JSON.stringify(next) + '\n');
  console.log(`done. ${prev?.items.length ?? 0} -> ${next.items.length} items, ${next.items.filter((i) => i.prizes?.length).length} with prizes`);
}

main().catch((err) => {
  console.error('FATAL:', err);
  process.exit(1);
});
