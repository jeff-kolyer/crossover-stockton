import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { loadMarkdownArticles } from './lib-articles.mjs';

const readJson = async (path) => JSON.parse(await readFile(path, 'utf8'));

const records = await readJson('workspace/records.json');
const md = await loadMarkdownArticles();

await mkdir('public/data', { recursive: true });
await writeFile('public/data/records.json', `${JSON.stringify(records, null, 2)}\n`);

await mkdir('src/generated', { recursive: true });
await writeFile(
  'src/generated/articles.js',
  `export const articlePages = ${JSON.stringify(md.pages)};\nexport const workspaceArticles = ${JSON.stringify(md.workspaceArticles)};\n`
);

console.log(`Built workspace data (${records.length} records, ${md.records.length} markdown articles).`);
