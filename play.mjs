import {createServer} from 'node:http';
import {createReadStream, statSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const port = 39124;
const host = '127.0.0.1';
const base = 'http://' + host + ':' + port;
const engine = 'runtime/engines/jenkins85-8cdef0d85/';
const files = new Set([
  'index.html', 'demo-catalog.json', 'rigs.zip',
  'runtime/player.html', 'runtime/player-bridge.js',
  'runtime/filesystems/58/TinyCore15Wine11.0-web.zip',
  ...['boxedwine.js','boxedwine.wasm','boxedwine-shell.js','boxedwine.css','fsfs.js'].map(name => engine + name),
]);
const types = {html:'text/html', js:'text/javascript', wasm:'application/wasm', zip:'application/zip', css:'text/css', json:'application/json'};

const server = createServer((req,res) => {
  const name = req.url.split('?')[0].slice(1) || 'index.html';
  if (req.headers.host !== host + ':' + port || req.headers['sec-fetch-site'] === 'cross-site') {
    res.writeHead(403).end();
    return;
  }
  if (!files.has(name) || !['HEAD','GET'].includes(req.method)) {
    res.writeHead(404).end();
    return;
  }
  const path = fileURLToPath(new URL(name === 'rigs.zip' ? name : 'preview/' + name,import.meta.url));
  const stat = statSync(path,{throwIfNoEntry:false});
  if (!stat?.isFile()) {
    res.writeHead(503).end('Missing local game or runtime file');
    return;
  }
  res.setHeader('Cross-Origin-Opener-Policy','same-origin');
  res.setHeader('Cross-Origin-Embedder-Policy','require-corp');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  res.setHeader('Content-Security-Policy',"default-src 'self' blob: data:; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' blob:; style-src 'self' 'unsafe-inline'; frame-ancestors 'self'; object-src 'none'; form-action 'none'");
  res.setHeader('Content-Type',types[name.split('.').pop()]);
  res.setHeader('Content-Length',stat.size);
  if (req.method === 'HEAD') res.end();
  else createReadStream(path).on('error', () => res.destroy()).pipe(res);
});
server.on('error',err => {
  if (err.code !== 'EADDRINUSE') throw err;
  console.log('Port 39124 is already in use. Check for a running copy.');
});
server.listen(port, host, () => console.log('Open ' + base + '/ in Chrome. Press Ctrl+C to stop.'));
