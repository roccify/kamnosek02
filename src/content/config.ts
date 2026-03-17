import { defineCollection, z } from 'astro:content';

const vodniki = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    urlslug: z.string(),
    tag: z.string(),
    opis: z.string(),
    kljucna_beseda: z.string(),
    datum: z.string(),
  }),
});

export const collections = { vodniki };
