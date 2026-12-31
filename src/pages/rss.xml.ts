import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

// 新着記事のRSS。Zapier が新しい item を検知して Facebook ページへ投稿する（2026-12-31〜）
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async ({ site }) => {
  const base = (site ?? new URL('https://keieikanri.ciza.co.jp')).href.replace(/\/$/, '');
  const posts = (await getCollection('blog'))
    
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const items = posts
    .map((post) => {
      const url = `${base}/blog/${post.id}`;
      return `<item><title>${esc(post.data.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${post.data.date.toUTCString()}</pubDate><description>${esc(post.data.description)}</description></item>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
<title>CIZAブログ（経営管理）</title>
<link>${base}/</link>
<description>株式会社シザコンサルティングの経営管理に関する記事</description>
<language>ja</language>
${items}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
