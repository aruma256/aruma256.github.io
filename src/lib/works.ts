import { getCollection, type CollectionEntry } from 'astro:content';

export type Work = CollectionEntry<'works'>;

/** 新しい順 */
export async function getWorks(): Promise<Work[]> {
  return (await getCollection('works')).sort((a, b) => b.data.year - a.data.year);
}

export function workUrl(work: Work): string {
  return `/works/${work.id}`;
}
