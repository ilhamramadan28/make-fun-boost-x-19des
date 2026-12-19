// Boost X 19 Des entry: hand POSTS.json to the output folder unchanged.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outDir, 'POSTS.json'));
console.log('boost-x-19des: POSTS.json ready');
