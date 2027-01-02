import assert from 'node:assert/strict';
import { test } from 'node:test';
import { firstLink, canPreview, extractPreview, loadPreview } from '../src/features/memory/links.ts';

const page = new URL('https://example.org/classes/intro#info');

test('handles embedded URLs, balanced parentheses, punctuation and unsupported input', () => {
  assert.equal(firstLink('Visit (https://example.org/wiki/A_(B)). Later https://example.com').pathname, '/wiki/A_(B)');
  assert.equal(firstLink('HTTP://example.org/test?name=one&day=2!').search, '?name=one&day=2');
  for (const note of ['hello', 'file:///tmp/test', 'https://user:pass@example.org', 'https://']) {
    assert.equal(firstLink(note), undefined);
  }
});

test('preview eligibility excludes HTTP, literal IPs, local names and custom ports', async () => {
  for (const url of ['http://example.org', 'https://127.0.0.1', 'https://[::1]', 'https://a.local',
    'https://example.org:8080', 'https://localhost']) {
    assert.equal(canPreview(new URL(url)), false);
    await assert.rejects(loadPreview(new URL(url), () => assert.fail()), /Unsupported/);
  }
});

test('Open Graph wins over HTML defaults and relative images resolve against the page', () => {
  const html = `<head><title>Fallback</title>
    <META content='Clay &amp; Glaze' property='og:title'>
    <meta name="description" content=" Make    bowls ">
    <meta property="og:image" content="../pottery.jpg"></head><body>Ignored</body>`;
  assert.deepEqual(extractPreview(html, page), {
    title: 'Clay & Glaze', description: 'Make bowls', imageUrl: 'https://example.org/pottery.jpg',
  });
});

test('plain titles, Twitter tags, unsupported image schemes and missing metadata', () => {
  assert.equal(extractPreview('<title>Tea &amp; cake</title>', page).title, 'Tea & cake');
  const data = extractPreview('<meta name="twitter:title" content="Museum"><meta property="og:image" content="data:,foo">', page);
  assert.equal(data.title, 'Museum');
  assert.equal(data.imageUrl, undefined);
  assert.throws(() => extractPreview('<body>Empty</body>', page), /No preview/);
});

test('requests only the page, excludes credentials and fragments and bounds parsing', async () => {
  const result = await loadPreview(page, async (url, options) => {
    assert.equal(url, 'https://example.org/classes/intro');
    assert.equal(options.credentials, 'omit');
    assert.equal(options.redirect, 'error');
    return new Response('<title>First</title>' + ' '.repeat(262144) +
      '<meta property="og:title" content="Too late">', { headers: { 'Content-Type': 'text/html; charset=UTF-8' } });
  });
  assert.equal(result.title, 'First');
  await assert.rejects(loadPreview(page, async () => new Response('not html')), /HTML/);
  await assert.rejects(loadPreview(page, async () => { throw new Error('Offline'); }), /Offline/);
});
