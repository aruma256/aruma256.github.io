import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/posts',
    // ファイル名 (YYYY-MM-DD-slug) を ID にする
    generateId: ({ entry }) => entry.split('/').pop()!.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    tags: z.array(z.string()).default([]),
    toc: z.boolean().default(false),
    // OGP やページ上部に使う画像
    image: z.string().optional(),
    // 外部寄稿記事 (link post)。指定するとブログ内にページは作られず、一覧からこの URL へ直接飛ぶ
    link: z.url().optional(),
  }),
});

const works = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/works' }),
  schema: z.object({
    title: z.string(),
    // カードや一覧に出す一言
    summary: z.string(),
    year: z.number(),
    // 作品の正規ページ (配布先・掲載先)
    link: z.url(),
    // 本文の後ろにカードで出すリンク (詳しく書いた記事など)。タイトルはリンク先のものをそのまま使う
    linkCard: z
      .object({
        title: z.string(),
        url: z.url(),
        // リンク先の OG 画像の URL。リポジトリには置かず、掲載先から直接読み込む
        image: z.url().optional(),
      })
      .optional(),
  }),
});

export const collections = { posts, works };
