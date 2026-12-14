import test from 'node:test';
import assert from 'node:assert/strict';

const base = process.env.TEST_BASE_URL || 'http://localhost:3000';
const site = process.env.NEXT_PUBLIC_SITE_URL || 'https://kystleik.vercel.app';

async function get(path) {
  const response = await fetch(`${base}${path}`);
  assert.equal(response.status, 200, `${path} should be available`);
  return response.text();
}

test('home pages expose canonical, language and social metadata', async () => {
  for (const [path, lang] of [['/', 'nn'], ['/en', 'en']]) {
    const html = await get(path);
    assert.match(html, new RegExp(`<html[^>]*lang="${lang}"`));
    assert.ok(html.includes(`rel="canonical" href="${site}${path === "/" ? "" : path}"`));
    assert.match(html, /property="og:image"/);
    assert.match(html, /hreflang="nn"/i);
    assert.match(html, /hreflang="en"/i);
    const match = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
    assert.ok(match, 'business JSON-LD should be present');
    assert.equal(JSON.parse(match[1])['@type'], 'LocalBusiness');
  }
});

test('published activity exposes a canonical URL and valid service data', async () => {
  const path = '/no/kurs-og-aktiviteter/sup-kurs';
  const html = await get(path);
  assert.ok(html.includes(`rel="canonical" href="${site}${path}"`));
  const scripts = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(match => JSON.parse(match[1]));
  const service = scripts.find(item => item['@type'] === 'Service');
  assert.ok(service);
  assert.equal(service.url, `${site}${path}`);
  assert.equal(service.provider['@id'], `${site}/#business`);
});

test('sitemap uses canonical public URLs and includes both languages', async () => {
  const xml = await get('/sitemap.xml');
  assert.ok(xml.includes(`<loc>${site}/</loc>`));
  assert.ok(xml.includes(`<loc>${site}/en</loc>`));
  assert.ok(xml.includes(`${site}/no/kurs-og-aktiviteter/sup-kurs`));
  assert.ok(!xml.includes('drafts.'));
});
