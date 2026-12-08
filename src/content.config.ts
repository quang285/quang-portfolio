import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const shot = z.object({ image: z.string(), caption: z.string().optional(), name: z.string().optional(), chapter: z.string().optional() });

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/projects' }),
  schema: z.object({
    id: z.string(),
    slug: z.string(),
    title: z.string(),
    kind: z.string().optional(),
    numeral: z.string().optional(),
    start: z.coerce.string().optional(),
    end: z.coerce.string().nullable().optional(),
    years: z.array(z.number()).default([]),
    summary: z.string().default(''),
    tags: z.array(z.string()).default([]),
    brief: z.string().optional(),
    facts: z.record(z.string()).default({}),
    images: z.object({ lead: z.string().optional(), leadCaption: z.string().optional(), detail: z.string().optional() }).default({}),
    steps: z.array(shot).optional(),
    gallery: z.array(shot).optional(),
    result: z.object({ value: z.coerce.string(), label: z.string().optional() }).nullable().optional(),
    archived: z.boolean().default(false),
    hidden: z.boolean().default(false),
  }).passthrough(),
});

const common = {
  place: z.string().default('[Place]'),
  start: z.coerce.string().default('[Start]'),
  end: z.coerce.string().nullable().default(null),
  summary: z.string().default(''),
  points: z.array(z.string()).max(4).default([]),
  link: z.object({ label: z.string(), href: z.string() }).optional(),
  image: z.string().optional(),
  gallery: z.array(shot).max(4).optional(),
};

const experience = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/experience' }),
  schema: z.object({ role: z.string(), org: z.string(), tools: z.array(z.string()).default([]), ...common }),
});

const education = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/education' }),
  schema: z.object({ degree: z.string(), school: z.string(), ...common }),
});

export const collections = { projects, experience, education };
