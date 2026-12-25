#!/usr/bin/env node
// Deliberate post-production-deploy notification; never runs during next build or previews.
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const origin = 'https://www.migrainecast.app';
const host = 'www.migrainecast.app';
const key = 'f7f3fa002935e6fb4592727cdfa27bb2';
const keyLocation = `${origin}/${key}.txt`;
const endpoint = 'https://api.indexnow.org/indexnow';

export function canonicalUrl(input) {
  const url = new URL(input, origin);
  if (url.origin !== origin || url.username || url.password || url.search || url.hash) {
    throw new Error(`Not a canonical public ${host} URL: ${input}`);
  }
  if (!/^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*$/.test(url.pathname) ||
      /^\/(?:api|admin|_next|_vercel)(?:\/|$)/.test(url.pathname)) {
    throw new Error(`Not an allowed public page path: ${input}`);
  }
  if (url.pathname !== '/' && url.pathname.endsWith('/')) {
    throw new Error(`Use the non-trailing-slash canonical page: ${input}`);
  }
  return url.href;
}

export function parseArgs(args) {
  let submit = false;
  let mode = 'changed';
  const pages = new Map();
  for (const arg of args) {
    if (arg === '--submit') { submit = true; continue; }
    if (arg === '--changed') { mode = 'changed'; continue; }
    if (arg === '--deleted') { mode = 'deleted'; continue; }
    if (arg.startsWith('-')) throw new Error(`Unknown option ${arg}`);
    const url = canonicalUrl(arg);
    if (pages.has(url) && pages.get(url) !== mode) throw new Error(`Conflicting page modes: ${url}`);
    pages.set(url, mode);
  }
  if (pages.size < 1 || pages.size > 25) throw new Error('Provide 1–25 deliberately selected new, updated, or deleted canonical pages. Do not send the full sitemap.');
  return { submit, pages };
}

function canonicalFromHtml(html) {
  for (const link of html.matchAll(/<link\b[^>]*>/gi)) {
    const attrs = Object.fromEntries([...link[0].matchAll(/\b(rel|href)\s*=\s*["']([^"']*)["']/gi)].map(m => [m[1].toLowerCase(), m[2]]));
    if (attrs.rel?.toLowerCase() === 'canonical') return attrs.href;
  }
  return undefined;
}

export async function run(args, fetcher = fetch) {
  const { submit, pages } = parseArgs(args);
  const keyFile = await readFile(new URL(`../public/${key}.txt`, import.meta.url), 'utf8');
  if (keyFile !== key) throw new Error('Local IndexNow verification key file mismatch.');
  const opts = { redirect: 'manual', signal: AbortSignal.timeout(15000), headers: { 'Cache-Control': 'no-cache' } };
  const liveKey = await fetcher(keyLocation, opts);
  if (liveKey.status !== 200 || (await liveKey.text()) !== key) throw new Error('Production IndexNow key is not live yet; wait for successful deployment.');
  const sitemapResponse = await fetcher(`${origin}/sitemap.xml`, { ...opts, signal: AbortSignal.timeout(15000) });
  if (sitemapResponse.status !== 200) throw new Error('Production sitemap is unavailable.');
  const sitemap = new Set([...(await sitemapResponse.text()).matchAll(/<loc>\s*([^<]+)\s*<\/loc>/g)].map(m => canonicalUrl(m[1].trim())));
  if (!sitemap.size) throw new Error('No canonical pages found in production sitemap.');
  for (const [url, mode] of pages) {
    const response = await fetcher(url, { ...opts, signal: AbortSignal.timeout(15000) });
    if (mode === 'deleted') {
      if (sitemap.has(url) || ![404, 410].includes(response.status)) throw new Error(`Deletion not verified in live production: ${url}`);
    } else {
      if (!sitemap.has(url) || response.status !== 200) throw new Error(`Page not live and listed in production sitemap: ${url}`);
      if (canonicalUrl(canonicalFromHtml(await response.text()) ?? 'https://invalid.invalid') !== url) throw new Error(`Live page canonical mismatch: ${url}`);
    }
  }
  const urlList = [...pages.keys()];
  console.log(`${submit ? 'Submitting' : 'Dry run: verified only'} ${urlList.length} production URL(s):\n${urlList.join('\n')}`);
  if (!submit) { console.log('No IndexNow request sent. Use --submit only after confirming the intended content deployment is live.'); return; }
  const response = await fetcher(endpoint, {
    method: 'POST', redirect: 'error', signal: AbortSignal.timeout(15000),
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
  });
  if (response.status === 200) { console.log('IndexNow HTTP 200: URLs received; indexing not guaranteed.'); return; }
  if (response.status === 202) { console.log('IndexNow HTTP 202: URLs received; key validation pending. Check Bing Webmaster Tools later.'); return; }
  if (response.status === 429) throw new Error('IndexNow HTTP 429: rate limited. Stop and retry later only if needed.');
  throw new Error(`IndexNow HTTP ${response.status}: receipt not confirmed. Inspect configuration before retrying.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  run(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });
}
