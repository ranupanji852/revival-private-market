#!/usr/bin/env node
// Refreshes every account in src/features/vexa/data/allAccounts.json with the
// full detail record (description, tags, photos, specs, order notes) published
// on the reference site. Run: node scripts/sync-accounts.mjs
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const SOURCE_ORIGIN = process.env.ACCOUNT_SOURCE_ORIGIN || 'https://vexagame.com';
const DATA_FILE = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/features/vexa/data/allAccounts.json',
);
const META_FILE = path.resolve(path.dirname(DATA_FILE), 'akunPagesMeta.json');
const CONCURRENCY = 6;
const HEADERS = { 'User-Agent': 'Mozilla/5.0 (account-sync)' };

async function getBuildId() {
  const html = await (await fetch(SOURCE_ORIGIN, { headers: HEADERS })).text();
  const match = html.match(/"buildId":"([^"]+)"/);
  if (!match) throw new Error('Could not find Next.js buildId on source site');
  return match[1];
}

async function fetchDetail(buildId, game, slug) {
  const url = `${SOURCE_ORIGIN}/_next/data/${buildId}/beli-akun/${game}/${slug}.json?game=${game}&slug=${slug}`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, { headers: HEADERS });
      if (res.status === 404) return null;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return (await res.json())?.pageProps?.account ?? null;
    } catch (err) {
      if (attempt === 2) throw err;
      await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
    }
  }
  return null;
}

// Keep locally mirrored screenshots when the source still has the same set;
// otherwise use the source CDN so every photo shown on the original appears.
function mergePictures(local, remote) {
  const remotePics = [...(remote.picture || [])].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
  if (remotePics.length === 0) return { picture: local.picture, picture_url: local.picture_url };
  const localPics = local.picture || [];
  const usable = localPics.length === remotePics.length && localPics.every((p) => p?.url);
  const picture = usable ? localPics : remotePics.map((p) => ({ url: p.url }));
  return { picture, picture_url: usable ? local.picture_url : remote.picture_url || picture[0].url };
}

function merge(local, remote) {
  return {
    ...local,
    title: remote.title ?? local.title,
    total_price: remote.total_price ?? local.total_price,
    total_price_raw: remote.total_price_raw ?? local.total_price_raw,
    original_price: remote.original_price ?? local.original_price,
    original_price_raw: remote.original_price_raw ?? local.original_price_raw,
    ...mergePictures(local, remote),
    meta_data: { ...local.meta_data, ...remote.meta_data },
    description: remote.description ?? local.description,
    order_popup_content: remote.order_popup_content || '',
    tag: Array.isArray(remote.tag) ? remote.tag.map(({ name, slug }) => ({ name, slug })) : local.tag,
    status: remote.status ?? local.status,
    is_flash_sale: remote.is_flash_sale ?? local.is_flash_sale,
    created_at: remote.created_at ?? local.created_at,
  };
}

async function main() {
  const data = JSON.parse(await readFile(DATA_FILE, 'utf8'));
  const buildId = await getBuildId();
  const jobs = Object.entries(data).flatMap(([game, list]) => list.map((acc, idx) => ({ game, idx, acc })));
  let done = 0;
  let missing = 0;
  let failed = 0;

  async function worker() {
    while (jobs.length) {
      const { game, idx, acc } = jobs.shift();
      try {
        const remote = await fetchDetail(buildId, game, acc.slug);
        if (remote) data[game][idx] = merge(acc, remote);
        else missing++;
      } catch (err) {
        failed++;
        console.warn(`! ${game}/${acc.slug}: ${err.message}`);
      }
      if (++done % 25 === 0) console.log(`synced ${done} accounts`);
    }
  }

  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  await writeFile(DATA_FILE, JSON.stringify(data));

  // Per-game guide cards shown in the account detail sidebar.
  const meta = JSON.parse(await readFile(META_FILE, 'utf8'));
  for (const [game, list] of Object.entries(data)) {
    if (!list[0] || !meta[game]) continue;
    const res = await fetch(
      `${SOURCE_ORIGIN}/_next/data/${buildId}/beli-akun/${game}/${list[0].slug}.json?game=${game}&slug=${list[0].slug}`,
      { headers: HEADERS },
    );
    const product = res.ok ? (await res.json())?.pageProps?.product : null;
    if (!product) continue;
    meta[game].productGuideHtml = product.description || '';
    meta[game].productRulesHtml = product.rules || '';
  }
  await writeFile(META_FILE, JSON.stringify(meta));
  console.log(`done: ${done} processed, ${missing} not on source, ${failed} failed`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
