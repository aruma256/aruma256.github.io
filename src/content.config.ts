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
    // 年表で同じ年の項目を並べるための月 (1〜12)。ページには表示しない
    month: z.number().int().min(1).max(12),
    // トップページのカードに出すラベル (使った技術や、作品の特徴など)。書いた順に並べる
    tags: z.array(z.string()).default([]),
    // トップページの「主な作品・実績」に載せる順番 (1 から)。GitHub のプロフィールのピン留めのように、代表的なものだけに付ける。
    // 付けない作品も、年表には載る
    pin: z.number().int().positive().optional(),
    // 年表に出すカード。省略すると year・month・title・summary でカードを 1 枚出す。
    // 1 つの作品を、年ごとに別のカードとして年表に載せたいときに使う (リンク先はどれも作品ページ)
    timeline: z
      .array(
        z.object({
          year: z.number(),
          month: z.number().int().min(1).max(12),
          title: z.string(),
          summary: z.string(),
          // このカードに出すタグ。省略すると作品の tags を使う
          tags: z.array(z.string()).optional(),
        }),
      )
      .optional(),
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
