#!/usr/bin/env node
/* Dev313station link checker — verifies every external link in index.html.
 * Usage: node scripts/check-links.mjs
 * Exit code 1 when at least one link fails (network error or 4xx/5xx other than auth/rate limits).
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const TIMEOUT_MS = 15000;
const CONCURRENCY = 6;
// Sites that answer browsers but reject bots/HEAD or rate-limit datacenter IPs.
const IGNORED_STATUS = new Set([401, 403, 405, 429, 999]);

const html = await readFile(join(root, 'index.html'), 'utf8');
const links = [...new Set([...html.matchAll(/href="(https:\/\/[^"\s]+)"/g)].map((m) => m[1]))];

async function checkOnce(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      method: 'GET',
      redirect: 'follow',
      signal: controller.signal,
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; Dev313station-link-check/1.0)' },
    });
    if (response.body && typeof response.body.cancel === 'function') {
      response.body.cancel().catch(() => {});
    }
    const status = response.status;
    return { url, status, ok: response.ok || IGNORED_STATUS.has(status) };
  } catch (error) {
    const reason = error && error.name === 'AbortError' ? 'timeout' : String(error && error.message);
    return { url, status: reason, ok: false };
  } finally {
    clearTimeout(timer);
  }
}

async function check(url) {
  const first = await checkOnce(url);
  // Retry once on network-level failures; an HTTP status answer is final.
  if (first.ok || typeof first.status === 'number') return first;
  return checkOnce(url);
}

const results = [];
let next = 0;

async function worker() {
  while (next < links.length) {
    const url = links[next++];
    results.push(await check(url));
  }
}

await Promise.all(Array.from({ length: Math.min(CONCURRENCY, links.length) }, worker));

const failed = results.filter((result) => !result.ok);
console.log(`Checked ${results.length} links in index.html — ${failed.length} failed.`);
for (const result of failed) {
  console.log(`FAIL ${result.status} ${result.url}`);
}
if (failed.length) process.exitCode = 1;
