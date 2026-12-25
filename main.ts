// Boost make.fun's newest posts on X (round boost-x-daily-20261224-2000).
//
// The entry itself is the X posts listed in POSTS.json: up to four posts from
// one public account, each a quote of, or direct reply to, a different
// @makefunai pool post (id at or above the floor post), each carrying
// make.fun and/or a @makefunai tag plus the play code, in its own words, with
// a like on every answered make.fun post. This program is the offline sanity
// check for that list: it reads POSTS.json beside it and refuses a list that
// is not 1-4 distinct x.com status URLs, so a malformed hand-in fails here
// instead of at the house gate. No network, deterministic.

import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, 'POSTS.json'), 'utf8');
const posts: unknown = JSON.parse(raw);

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list between 1 and 4 post URLs');
}
const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string') throw new Error('every post must be a URL string');
  const match = /^https:\/\/(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)$/.exec(post);
  if (!match) throw new Error(`not an X status URL: ${post}`);
  if (seen.has(match[3])) throw new Error(`duplicate post id: ${match[3]}`);
  seen.add(match[3]);
}
for (const post of posts) console.log(post);
console.log(`POSTS.json ok: ${posts.length} post(s)`);
