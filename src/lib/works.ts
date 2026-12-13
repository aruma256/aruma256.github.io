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

export function workUrl(work: Work): string {
  return `/works/${work.id}`;
}

/** トップのカードと作品ページで、同じ作品のタイトルをつなぐための名前 */
export function workTransitionName(work: Work): string {
  return `work-title-${work.id}`;
}
