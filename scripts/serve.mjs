import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { gzipSync } from 'node:zlib';
const root = resolve(import.meta.dirname, '..');
const port = Number(process.env.TEHNIKA_PORT || 4173);
const types = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml', '.png':'image/png', '.jpg':'image/jpeg', '.webp':'image/webp', '.woff2':'font/woff2', '.ttf':'font/ttf', '.json':'application/json; charset=utf-8' };
const compressed=new Map();
const server = http.createServer(async (req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const file = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
    if (!file.startsWith(root + sep) || pathname.includes('/.') || !types[extname(file)]) { res.writeHead(403); return res.end('Forbidden'); }
    const fileStat = await stat(file);
    if (!fileStat.isFile()) throw new Error('Not found');
    const etag=`W/"${fileStat.size}-${fileStat.mtimeMs}"`;
    const headers={'Content-Type':types[extname(file)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','ETag':etag,'Vary':'Accept-Encoding'};
    if(req.headers['if-none-match']===etag){res.writeHead(304,headers);return res.end();}
    let body;
    if(/\.(html|js|css|svg|json)$/.test(file)&&/\bgzip\b/.test(req.headers['accept-encoding']||'')){
      const cached=compressed.get(file);
      body=cached?.etag===etag?cached.body:gzipSync(await readFile(file));
      compressed.set(file,{etag,body});headers['Content-Encoding']='gzip';
    }else body=await readFile(file);
    res.writeHead(200, { ...headers,'Content-Length':body.length });
    res.end(body);
  } catch { res.writeHead(404); res.end('Not found'); }
});
server.listen(port, '127.0.0.1', () => console.log(`ТехноМир: http://127.0.0.1:${port}`));
server.on('error', error => { console.error(error.message); process.exitCode = 1; });
