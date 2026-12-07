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
const { server } = await preview({
  root: fileURLToPath(root),
  server: { host: values.host, port: Number(values.port) },
});

// Astro's static preview does not read Nimbus's generated _headers file.
const contentTypes = new Map([
  ['llms.txt', 'text/plain; charset=utf-8'],
  ['index.md', 'text/markdown; charset=utf-8'],
]);
const documentHeaders = new Map();
for (const file of readdirSync(new URL('dist/', root), { recursive: true })) {
  const contentType = contentTypes.get(basename(file));
  if (contentType) {
    const pathname = file.split(sep).map(encodeURIComponent).join('/');
    documentHeaders.set(`/${pathname}`, contentType);
  }
}

server.prependListener('request', (request, response) => {
  const [pathname] = request.url.split('?', 1);
  const contentType = documentHeaders.get(pathname);
  if (contentType) response.setHeader('Content-Type', contentType);

  if (pathname === '/.well-known/agent-skills/index.json' || pathname === '/.well-known/agent-skills/hachure.tar.gz') {
    response.setHeader('Access-Control-Allow-Origin', '*');
  }
  if (pathname !== '/.well-known/agent-skills/hachure.tar.gz') return;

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
