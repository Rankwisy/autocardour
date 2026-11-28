/**
 * Local preview that mimics the two-domain setup:
 *   http://localhost:4321 → dist/fr (autocardour.be)
 *   http://localhost:4322 → dist/en (autocardour.com)
 * Usage: node tools/serve.mjs [basePort]   (French on basePort, English on basePort + 1)
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const DIST = join(import.meta.dirname, '..', 'dist');
const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };

const serve = (dir, port) =>
  createServer(async (req, res) => {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    const rel = normalize((path.endsWith('/') ? `${path}index.html` : path).replace(/^\/+/, ''));
    if (rel.startsWith('..')) { res.writeHead(403).end('Forbidden'); return; }
    try {
      const body = await readFile(join(DIST, dir, rel));
      res.writeHead(200, { 'Content-Type': TYPES[extname(rel)] || 'application/octet-stream' }).end(body);
    } catch {
      const body = await readFile(join(DIST, '404.html')).catch(() => '404');
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(body);
    }
  }).listen(port, () => console.log(`${dir}: http://localhost:${port}`));

const BASE = Number(process.argv[2] || 4321);
serve('fr', BASE);
serve('en', BASE + 1);
