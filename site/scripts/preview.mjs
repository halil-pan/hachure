import { readdirSync } from 'node:fs';
import { basename, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';
import { preview } from 'astro';

const { values } = parseArgs({
  options: {
    host: { type: 'string', default: '127.0.0.1' },
    port: { type: 'string', default: '4321' },
  },
});
const root = new URL('../', import.meta.url);
const base = (process.env.HACHURE_SITE_BASE ?? '').replace(/\/+$/, '');
const skillPath = base + '/.well-known/agent-skills/';
const { server } = await preview({
  root: fileURLToPath(root),
  server: { host: values.host, port: Number(values.port) },
});

// Astro's static preview does not read Nimbus's generated _headers file.
const documentHeaders = new Map();
for (const file of readdirSync(new URL('dist/', root), { recursive: true })) {
  const name = basename(file);
  const contentType = name.endsWith('.txt') ? 'text/plain; charset=utf-8'
    : name === 'index.md' ? 'text/markdown; charset=utf-8' : undefined;
  if (contentType) {
    const pathname = file.split(sep).map(encodeURIComponent).join('/');
    documentHeaders.set(`${base}/${pathname}`, contentType);
  }
}

server.prependListener('request', (request, response) => {
  const [pathname] = request.url.split('?', 1);
  const contentType = documentHeaders.get(pathname);
  if (contentType) response.setHeader('Content-Type', contentType);

  if (pathname === skillPath + 'index.json' || pathname === skillPath + 'hachure.tar.gz') {
    response.setHeader('Access-Control-Allow-Origin', '*');
  }
  if (pathname !== skillPath + 'hachure.tar.gz') return;

  // Vite serves .gz as HTTP compression by default. The Skill index hashes the archive itself.
  response.setHeader('Content-Type', 'application/gzip');
  const writeHead = response.writeHead;
  response.writeHead = function (status, ...args) {
    this.removeHeader('Content-Encoding');
    const headers = args.at(-1);
    if (headers && typeof headers === 'object') delete headers['Content-Encoding'];
    return writeHead.call(this, status, ...args);
  };
});
