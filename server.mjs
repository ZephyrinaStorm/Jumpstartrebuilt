// Optional Node.js host for Bot-Hosting or local use. No third-party packages.
import { createServer } from 'node:http';
import { stat, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { resolve, extname, sep } from 'node:path';

const root = fileURLToPath(new URL('./public/', import.meta.url));
const oldPages = new Map([
  ['/projects.html', '/games/'], ['/about.html', '/history/'],
  ['/gallery.html', '/gallery/'], ['/community.html', '/community/'],
  ['/guide.html', '/guide/'], ['/faq.html', '/faq/'],
  ['/support.html', '/support/'], ['/project-info.html', '/project-info/']
]);
const types = new Map([
  ['.html', 'text/html; charset=utf-8'], ['.css', 'text/css; charset=utf-8'],
  ['.js', 'text/javascript; charset=utf-8'], ['.png', 'image/png'],
  ['.jpg', 'image/jpeg'], ['.jpeg', 'image/jpeg'], ['.webp', 'image/webp'],
  ['.svg', 'image/svg+xml'], ['.ico', 'image/x-icon']
]);

export function createSiteServer() {
  return createServer(async (request, response) => {
    const error = (status, message) => {
      response.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8', 'X-Content-Type-Options': 'nosniff' });
      response.end(request.method === 'HEAD' ? undefined : message);
    };
    if (!['GET', 'HEAD'].includes(request.method)) {
      response.setHeader('Allow', 'GET, HEAD'); return error(405, 'Method not allowed.');
    }
    try {
      const url = new URL(request.url, 'http://localhost');
      let path;
      try { path = decodeURIComponent(url.pathname); } catch { return error(400, 'Invalid address.'); }
      if (path.includes('\\') || path.includes('\0') || path.split('/').some(part => part.startsWith('.')))
        return error(404, 'Page not found.');
      const redirect = target => {
        response.writeHead(301, { Location: target + url.search }); response.end();
      };
      if (oldPages.has(path)) return redirect(oldPages.get(path));
      if (path.endsWith('/index.html')) return redirect(path.slice(0, -'index.html'.length));
      let file = resolve(root, '.' + path);
      if (file !== resolve(root) && !file.startsWith(resolve(root) + sep)) return error(404, 'Page not found.');
      let info;
      try { info = await stat(file); } catch { return error(404, 'Page not found.'); }
      if (info.isDirectory()) {
        if (!path.endsWith('/')) return redirect(path + '/');
        file = resolve(file, 'index.html');
        try { info = await stat(file); } catch { return error(404, 'Page not found.'); }
      }
      const type = types.get(extname(file).toLowerCase());
      if (!info.isFile() || !type) return error(404, 'Page not found.');
      const body = await readFile(file);
      response.writeHead(200, {
        'Content-Type': type, 'Content-Length': body.length,
        'Cache-Control': type.startsWith('text/html') ? 'no-cache' : 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff'
      });
      response.end(request.method === 'HEAD' ? undefined : body);
    } catch (errorObject) {
      console.error('Request failed:', errorObject.message);
      if (!response.headersSent) error(500, 'The request could not be completed.');
      else response.end();
    }
  });
}

if (resolve(process.argv[1] || '') === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.SERVER_PORT || process.env.PORT || 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('SERVER_PORT or PORT must be a number from 1 to 65535.');
  const server = createSiteServer();
  server.listen(port, '0.0.0.0', () => console.log(`JumpStart Reboot is running on port ${port}.`));
  for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.close());
}
