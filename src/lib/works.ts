import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'works'>;

/** 新しい順 */
export async function getWorks(): Promise<Work[]> {
  return (await getCollection('works')).sort((a, b) => b.data.year - a.data.year);
}

export function workUrl(work: Work): string {
  return `/works/${work.id}`;
}

/** トップのカードと作品ページで、同じ作品のタイトルをつなぐための名前 */
export function workTransitionName(work: Work): string {
  return `work-title-${work.id}`;
}
