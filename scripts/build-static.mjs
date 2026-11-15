import { readdir, readFile, mkdir, copyFile, writeFile } from 'node:fs/promises';
import { resolve, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';

const root = fileURLToPath(new URL('../', import.meta.url));
const destination = resolve(root, 'dist');
const runtime = (await readdir(root)).filter(name => ['index.html', '404.html'].includes(name) || /\.(js|css)$/.test(name));
const assets = (await readdir(join(root, 'assets'))).filter(name => /\.(webp|svg|woff2|css)$/.test(name));
const files = [...runtime, ...assets.map(name => `assets/${name}`)];
await mkdir(join(destination, 'assets'), { recursive: true });
const manifest = {};
for (const file of files) {
  await copyFile(join(root, file), join(destination, file));
  const data = await readFile(join(destination, file));
  // Hash format used by Cloudflare's official direct asset upload example.
  const hash = createHash('sha256').update(data.toString('base64') + extname(file).slice(1)).digest('hex').slice(0, 32);
  manifest[`/${file}`] = { hash, size: data.length };
}
await mkdir(join(root, 'artifacts', 'deployment'), { recursive: true });
await writeFile(join(root, 'artifacts', 'deployment', 'manifest.json'), JSON.stringify(manifest));
console.log(`Prepared ${files.length} public files (${(Object.values(manifest).reduce((n, f) => n + f.size, 0) / 1024 / 1024).toFixed(2)} MiB).`);
