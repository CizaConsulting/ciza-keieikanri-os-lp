import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    keywords: z.array(z.string()).default([]),
    date: z.coerce.date(),
    // タイトル・説明文などを改訂した日。JSON-LD の dateModified に使う
    updated: z.coerce.date().optional(),
    author: z.string(),
    // 本文の後に埋め込む YouTube 動画の ID（src/data/videos.ts に登録したもの）
    videos: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
