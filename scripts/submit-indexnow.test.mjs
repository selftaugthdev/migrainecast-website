import { strict as assert } from 'node:assert';
import { test } from 'node:test';
import { canonicalUrl, parseArgs } from './submit-indexnow.mjs';

test('canonical URLs are restricted to production page paths', () => {
  assert.equal(canonicalUrl('/blog/example'), 'https://www.migrainecast.app/blog/example');
  assert.equal(canonicalUrl('/'), 'https://www.migrainecast.app/');
  for (const value of ['https://evil.example/', 'https://migrainecast.app/', '/blog/example?utm_source=x', '/blog/example#fragment', '/api/private', '/_next/static', '/key.txt', '/blog/example/']) assert.throws(() => canonicalUrl(value));
});
test('deliberate URL selection, dedupe, dry-run default and bounds', () => {
  const parsed = parseArgs(['/blog/a', '/blog/a', '--deleted', '/blog/b']);
  assert.equal(parsed.submit, false);
  assert.equal(parsed.pages.size, 2);
  assert.equal(parsed.pages.get('https://www.migrainecast.app/blog/b'), 'deleted');
  assert.equal(parseArgs(['--submit','/blog/a']).submit, true);
  assert.throws(() => parseArgs([]));
  assert.throws(() => parseArgs(['/blog/a', '--deleted', '/blog/a']));
  assert.throws(() => parseArgs(Array.from({ length: 26 }, (_, n) => `/blog/a${n}`)));
});

import { readFile, readdir } from 'node:fs/promises';
import { run } from './submit-indexnow.mjs';

const root = 'https://www.migrainecast.app';
const keyName = (await readdir(new URL('../public/', import.meta.url))).find(name => /^[a-f0-9]{32}\.txt$/.test(name));
const fixtureKey = await readFile(new URL(`../public/${keyName}`, import.meta.url), 'utf8');
function fixtureFetcher({ pageStatus = 200, canonical = `${root}/blog/a`, apiStatus = 200 } = {}) {
  const requests = [];
  const fakeFetch = async (url, opts = {}) => {
    requests.push({ url, opts });
    if (url === `${root}/${keyName}`) return new Response(fixtureKey);
    if (url === `${root}/sitemap.xml`) return new Response(`<urlset><url><loc>${root}/blog/a</loc></url></urlset>`);
    if (url === `${root}/blog/a`) return new Response(`<link href="${canonical}" rel="canonical"/>`, { status: pageStatus });
    if (url === `${root}/blog/deleted`) return new Response('Not found', { status: 404 });
    if (url === 'https://api.indexnow.org/indexnow') return new Response('', { status: apiStatus });
    throw new Error(`Unexpected request: ${url}`);
  };
  return { requests, fakeFetch };
}
test('dry run checks deployed key/sitemap/page without contacting IndexNow', async () => {
  const { requests, fakeFetch } = fixtureFetcher();
  await run(['/blog/a'], fakeFetch);
  assert.equal(requests.length, 3);
  assert.equal(requests.some(r => r.opts.method === 'POST'), false);
});
test('submit verifies changes/deletion and sends only the selected URLs once', async () => {
  const { requests, fakeFetch } = fixtureFetcher({ apiStatus: 202 });
  await run(['--submit','/blog/a','--deleted','/blog/deleted'], fakeFetch);
  const posts = requests.filter(r => r.opts.method === 'POST');
  assert.equal(posts.length, 1);
  const body = JSON.parse(posts[0].opts.body);
  assert.deepEqual(body.urlList, [`${root}/blog/a`, `${root}/blog/deleted`]);
  assert.equal(body.host, 'www.migrainecast.app');
  assert.equal(body.keyLocation, `${root}/${keyName}`);
});
test('bad canonical blocks notification, and HTTP 429 does not retry', async () => {
  const mismatch = fixtureFetcher({ canonical: `${root}/blog/other` });
  await assert.rejects(run(['--submit','/blog/a'], mismatch.fakeFetch));
  assert.equal(mismatch.requests.some(r => r.opts.method === 'POST'),false);
  const limited = fixtureFetcher({ apiStatus: 429 });
  await assert.rejects(run(['--submit','/blog/a'], limited.fakeFetch), /429/);
  assert.equal(limited.requests.filter(r => r.opts.method === 'POST').length,1);
});
