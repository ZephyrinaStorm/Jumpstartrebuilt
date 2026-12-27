import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createSiteServer } from '../server.mjs';
const server = createSiteServer();
let base;
before(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => {
  await new Promise(resolve => server.close(resolve));
});
const get = (path, options) => fetch(new URL(path, base), options);
const pages = ['/', '/games/', '/history/', '/gallery/', '/community/', '/guide/', '/faq/', '/support/', '/project-info/'];

test('all nine pages load directly with clean links and working local assets', async () => {
  for (const page of pages) {
    const response = await get(page); assert.equal(response.status, 200, page);
    const source = await response.text();
    assert.match(source, /JumpStart Reboot/);
    assert.match(source, /id="main-content"/);
    assert.match(source, /href="(?:\.\.\/|\.\/)styles\.css"/);
    assert.doesNotMatch(source, /\.cshtml|ui2009\.css/);
    for (const link of new Set([...source.matchAll(/(?:href|src)="([^"]+)"/g)].map(m => m[1]))) {
      if (/^(?:https?:|mailto:|#)/.test(link)) continue;
      assert.doesNotMatch(link, /\.html(?:[?#]|$)/, `${page}: ${link}`);
      const target = new URL(link.replaceAll('&amp;', '&'), new URL(page, base));
      assert.equal((await fetch(target)).status, 200, `${page}: ${link}`);
    }
  }
});

test('old page links, explicit index files, and slashless routes redirect cleanly', async () => {
  const legacy = { '/index.html': '/', '/projects.html': '/games/', '/about.html': '/history/', '/gallery.html': '/gallery/', '/community.html': '/community/', '/guide.html': '/guide/', '/faq.html': '/faq/', '/support.html': '/support/', '/project-info.html': '/project-info/' };
  for (const [old, expected] of Object.entries(legacy)) {
    const response = await get(old + '?ref=test', { redirect: 'manual' });
    assert.equal(response.status, 301); assert.equal(response.headers.get('location'), expected + '?ref=test');
  }
  for (const page of pages.slice(1)) {
    for (const variant of [page.slice(0, -1), page + 'index.html']) {
      const response = await get(variant, { redirect: 'manual' });
      assert.equal(response.status, 301); assert.equal(response.headers.get('location'), page);
    }
  }
});

test('full archive, download notices and original contact information are retained', async () => {
  const source = await (await get('/games/')).text();
  assert.equal([...source.matchAll(/class="card archive-game"/g)].length, 509);
  for (const text of ['MarineLand','Adventure Land','Future Land','laggy','MAGIC_WoJS_1.1.0.zip','MAGIC_MB.zip','jumpstarttrilogy@gmail.com']) assert.ok(source.includes(text), text);
  const community = await (await get('/community/')).text();
  for (const code of ['tRJ8N58HrQ','GfKvmGG2Uf','2vTCM7F53K']) assert.ok(community.includes(code));
});

test('server exposes only public files and handles missing pages, HEAD and methods', async () => {
  for (const path of ['/server.mjs','/package.json','/.git/HEAD','/.env','/tests/site.test.mjs','/missing-page/','/assets/'])
    assert.equal((await get(path)).status, 404, path);
  const head = await get('/styles.css', { method:'HEAD' });
  assert.equal(head.status, 200); assert.equal(await head.text(), '');
  assert.match(head.headers.get('content-type'), /text\/css/);
  assert.equal((await get('/', { method:'POST' })).status, 405);
});
