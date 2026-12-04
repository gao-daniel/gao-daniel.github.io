const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = process.cwd();
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.png': 'image/png' };
http.createServer((req, res) => {
  let route;
  try { route = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); } catch { res.writeHead(400).end(); return; }
  if (route.endsWith('/')) route += 'index.html';
  const file = path.resolve(root, '.' + route);
  const relative = path.relative(root, file);
  if (relative.startsWith('..') || relative.split(path.sep).some(p => p.startsWith('.')) || !TYPES[path.extname(file)]) { res.writeHead(404).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end('Page not found'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)], 'Cache-Control': 'no-store' });
    res.end(data);
  });
}).listen(5173, '127.0.0.1', () => console.log('Local: http://127.0.0.1:5173/'));
