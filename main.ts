// Boost X 20261225 entry dossier.
// Reads POSTS.json beside this file and prints a stable summary:
// one line per entered post plus a count footer. No network,
// no clock, no randomness: same input, same bytes, every run.
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, 'POSTS.json'), 'utf8');
const data = JSON.parse(raw) as { posts?: unknown };
const posts: string[] = Array.isArray(data.posts)
  ? data.posts.filter((p): p is string => typeof p === 'string')
  : [];

const idOf = (url: string): string => {
  const m = url.match(/status\/(\d+)/);
  return m ? m[1] : 'unknown';
};

console.log('boost-x-daily-20261225-2000 entry');
posts.forEach((url, i) => {
  console.log(`${i + 1}. ${idOf(url)} ${url}`);
});
const unique = new Set(posts).size;
console.log(`posts=${posts.length} unique=${unique} valid=${unique === posts.length && posts.length <= 4}`);
