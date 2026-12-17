import { readFile, rename, writeFile } from 'node:fs/promises';
import { checkBandaiCalendar } from './bandai-calendar.mjs';

const path = 'data/schedule.json';
const previous = JSON.parse(await readFile(path, 'utf8'));
const next = await checkBandaiCalendar(previous);
console.log('BANDAI SPIRITS: ' + previous.items.length + ' → ' + next.items.length + ' releases; detail timestamp preserved: ' + next.scraped_at);
await writeFile(path + '.tmp', JSON.stringify(next) + '\n');
await rename(path + '.tmp', path);
