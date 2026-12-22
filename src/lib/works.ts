import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'works'>;

/** 年と月で並べるときの値 */
export function sortKey(item: { year: number; month: number }): number {
  return item.year * 100 + item.month;
}

/** 新しい順 */
export async function getWorks(): Promise<Work[]> {
  return (await getCollection('works')).sort((a, b) => sortKey(b.data) - sortKey(a.data));
}

/** トップページにピン留めする作品。pin の順 */
export async function getPinnedWorks(): Promise<Work[]> {
  return (await getCollection('works'))
    .filter((work) => work.data.pin !== undefined)
    .sort((a, b) => a.data.pin! - b.data.pin!);
}

export function workUrl(work: Work): string {
  return `/works/${work.id}`;
}

/** 趣味か仕事かを表すタグ。tags の先頭に書き、ほかのタグより目立たせる */
const EMPHASIS_TAGS = ['趣味', '仕事'];

export function isEmphasisTag(tag: string): boolean {
  return EMPHASIS_TAGS.includes(tag);
}
