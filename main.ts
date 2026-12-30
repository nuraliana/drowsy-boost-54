// Day-eight Boost X entry (Node 22, standard library only).
// The entry itself is the four X quote posts in POSTS.json; this
// program validates the list, copies it to the output folder, exits 0.
// Eight editions in, showing up is the strategy.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const raw = readFileSync(join(sourceDir, 'POSTS.json'), 'utf8');
const parsed = JSON.parse(raw) as { posts?: unknown };
const posts = parsed.posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  console.error('POSTS.json must list between 1 and 4 post addresses');
  process.exit(1);
}
const pattern = /^https:\/\/(x|twitter)\.com\/([^/]+)\/status\/\d+$/;
const accounts = new Set<string>();
for (const post of posts) {
  const match = typeof post === 'string' ? post.match(pattern) : null;
  if (!match) {
    console.error(`not an X post address: ${String(post)}`);
    process.exit(1);
  }
  accounts.add(match[2].toLowerCase());
}
if (accounts.size !== 1) {
  console.error(`posts must share one account, saw: ${[...accounts].join(', ')}`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(sourceDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
const account = [...accounts][0];
console.log(`entry ok: ${posts.length} posts from @${account}`);
