import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const dist = resolve('dist');
const port = Number(process.env.PORT || 4173);
const mimes = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.xml':'application/xml','.ics':'text/calendar; charset=utf-8','.bib':'text/plain; charset=utf-8','.txt':'text/plain; charset=utf-8'};
createServer(async (req,res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const file = resolve(dist, '.'+pathname, ...(extname(pathname)?[]:['index.html']));
    if (!file.startsWith(dist+sep)) throw new Error('Outside output directory');
    const bytes = await readFile(file);
    res.writeHead(200, {'Content-Type':mimes[extname(file)]||'application/octet-stream','X-Robots-Tag':'noindex, nofollow'});
    res.end(bytes);
  } catch {
    res.writeHead(404, {'Content-Type':mimes['.html']});
    res.end(await readFile(resolve(dist,'404.html')));
  }
}).listen(port,'127.0.0.1',()=>console.log('LACCEI preview: http://127.0.0.1:'+port));
