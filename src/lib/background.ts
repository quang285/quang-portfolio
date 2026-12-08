import { getCollection, type CollectionEntry } from 'astro:content';

export type Experience = CollectionEntry<'experience'>;
export type Education = CollectionEntry<'education'>;

type Dated = { id: string; data: { start: string; end: string | null } };
const endKey = (e: Dated) => (e.data.end == null ? '9999-99' : String(e.data.end));
const newest = (a: Dated, b: Dated) => endKey(b).localeCompare(endKey(a)) || a.id.localeCompare(b.id);

export async function getExperience(): Promise<Experience[]> {
  return (await getCollection('experience')).sort(newest);
}

export async function getEducation(): Promise<Education[]> {
  return (await getCollection('education')).sort(newest);
}

const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const now = new Date().toISOString().slice(0, 7);
const fmt = (v: string) => { const m = /^(\d{4})-(\d{2})$/.exec(v); return m ? `${M[+m[2] - 1]} ${m[1]}` : v; };
export const dates = (d: { start: string; end: string | null }) =>
  `${fmt(d.start)} to ${d.end == null ? 'now' : fmt(d.end) + (/^\d{4}-\d{2}$/.test(d.end) && d.end > now ? ' (expected)' : '')}`;
