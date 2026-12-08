import fs from 'node:fs';
import path from 'node:path';
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

export const END_SECTIONS = ['The outcome', 'What I learned', 'The deliverable', 'Next time'];

export function exists(src?: string | null): boolean {
  if (!src) return false;
  if (/^https?:/.test(src)) return true;
  return fs.existsSync(path.join(process.cwd(), 'public', src));
}

const endKey = (p: Project) => (p.data.end == null ? '9999-99' : String(p.data.end));
const yearOf = (s?: string | null) => (s ? parseInt(String(s).slice(0, 4), 10) : NaN);

export async function getProjects(): Promise<Project[]> {
  const all = (await getCollection('projects')).filter((p) => !p.data.hidden);
  return all.sort((a, b) => endKey(b).localeCompare(endKey(a)) || b.data.id.localeCompare(a.data.id));
}

export function numeralOf(p: Project): string {
  if (p.data.end == null) return 'Now';
  if (p.data.numeral) return p.data.numeral;
  return '’' + String(yearOf(p.data.end)).slice(2);
}


export function openText(title: string) {
  const second = title.charAt(1);
  return 'Open ' + (second && second === second.toLowerCase() && second !== second.toUpperCase() ? title.charAt(0).toLowerCase() + title.slice(1) : title);
}

export function neighbours(list: Project[], slug: string) {
  const i = list.findIndex((p) => p.data.slug === slug);
  const n = list.length;
  return { prev: list[(i - 1 + n) % n], next: list[(i + 1) % n] };
}

export interface Section { heading: string; html: string }

export function sections(html: string): Section[] {
  const parts = html.split(/<h2[^>]*>/).slice(1);
  return parts.map((part) => {
    const [h, ...rest] = part.split('</h2>');
    const body = rest.join('</h2>').replace(/<p>/g, '<p class="tx">').replace(/<ul>/g, '<ul class="tx">').trim();
    return { heading: h.replace(/<[^>]+>/g, '').trim(), html: body };
  });
}

export function splitStory(html: string) {
  const all = sections(html);
  return {
    pre: all.filter((s) => !END_SECTIONS.includes(s.heading)),
    end: all.filter((s) => END_SECTIONS.includes(s.heading)),
  };
}
