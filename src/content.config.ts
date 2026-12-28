import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';
import { parse } from 'yaml';

// Text is either the same in both languages, or given once per language.
const text = z.union([z.string(), z.object({ en: z.string(), mk: z.string() }).strict()]);

const entry = z.object({
  id: z.string(),
  order: z.number(),
  group: z.string(),
  title: text,
  featured: z.boolean().default(false),
  people: text.optional(),
  when: text.optional(),
  text: text.optional(),
  url: z.url().optional(),
}).strict();

// Astro sorts entries by id, so remember where each one stands in the file.
const inOrder = (yaml: string) => (parse(yaml) as object[]).map((e, order) => ({ ...e, order }));
const section = (name: string) => defineCollection({ loader: file(`src/data/${name}.yaml`, { parser: inOrder }), schema: entry });

export const collections = {
  research: section('research'),
  academic: section('academic'),
  professional: section('professional'),
};
