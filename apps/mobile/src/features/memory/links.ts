import { Parser } from 'htmlparser2';
import type { LinkPreview } from '@dosomething/domain';

function webUrl(value: string, base?: string): URL | undefined {
  try {
    const url = new URL(value, base);
    if (!['https:', 'http:'].includes(url.protocol) || url.username || url.password) return;
    return url;
  } catch {
    return;
  }
}

export function firstLink(text: string) {
  for (const [token] of text.matchAll(/\bhttps?:\/\/[^\s<>"“”]+/gi)) {
    let value = token.replace(/[.,!?:;'’\]}]+$/, '');
    // Keep balanced parentheses in paths such as wiki article names.
    const extra = value.split(')').length - value.split('(').length;
    if (extra > 0) value = value.replace(/\)+$/, tail => tail.slice(extra));
    const url = webUrl(value);
    if (url) return url;
  }
}

export function canPreview(url: URL) {
  const host = url.hostname.toLowerCase().replace(/\.$/, '');
  return url.protocol === 'https:' && !url.port && !url.username && !url.password &&
    /^[a-z0-9.-]+\.[a-z][a-z0-9-]+$/.test(host) &&
    !/\.(localhost|local|internal|lan|home|arpa|onion)$/.test(host);
}

export function extractPreview(html: string, page: URL): LinkPreview {
  const fields = new Map<string, string>();
  let title = '';
  let inTitle = false;
  const parser = new Parser({
    onopentag(tag, attrs) {
      if (tag === 'body') parser.pause();
      if (tag === 'title') inTitle = true;
      if (tag !== 'meta') return;
      const key = (attrs.property || attrs.name || '').toLowerCase();
      const content = attrs.content?.trim();
      if (content && !fields.has(key)) fields.set(key, content);
    },
    ontext(text) { if (inTitle) title += text; },
    onclosetag(tag) { if (tag === 'title') inTitle = false; },
  });
  parser.end(html);
  const clean = (s: string, limit: number) => s.replace(/\s+/g, ' ').trim().slice(0, limit);
  const heading = clean(fields.get('og:title') || fields.get('twitter:title') || title, 180);
  const description = clean(fields.get('og:description') || fields.get('twitter:description') ||
    fields.get('description') || '', 400);
  const src = fields.get('og:image:secure_url') || fields.get('og:image') || fields.get('twitter:image');
  const image = src && src.length <= 2048 ? webUrl(src, page.href) : undefined;
  const imageUrl = image && canPreview(image) ? image.href : undefined;
  if (!heading && !description && !imageUrl) throw new Error('No preview metadata');
  return { title: heading, description, imageUrl };
}

type RequestPage = (url: string, options: RequestInit) => Promise<Response>;
const maxBytes = 256 * 1024;

export async function loadPreview(url: URL, request: RequestPage) {
  if (!canPreview(url)) throw new Error('Unsupported preview URL');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await request(url.href.split('#')[0], {
      credentials: 'omit', redirect: 'error', signal: controller.signal,
      headers: { Accept: 'text/html' },
    });
    if (!response.ok || response.redirected || !response.body ||
        !/^text\/html\b/i.test(response.headers.get('content-type') || '')) {
      throw new Error('Expected an HTML page');
    }
    const reader = response.body.getReader();
    const bytes = new Uint8Array(maxBytes);
    let size = 0;
    while (size < maxBytes) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = value.subarray(0, maxBytes - size);
      bytes.set(chunk, size);
      size += chunk.length;
    }
    return extractPreview(new TextDecoder().decode(bytes.subarray(0, size)), url);
  } finally {
    clearTimeout(timeout);
    controller.abort();
  }
}
