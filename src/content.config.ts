import { file, glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const services = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/services" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum([
      "Repairs",
      "Drains & sewer",
      "Water heaters",
      "Installations",
      "Water quality",
    ]),
    icon: z.string(),
    order: z.number().default(100),
    featured: z.boolean().default(false),
    emergency: z.boolean().default(false),
    priceFrom: z.string().optional(),
    signs: z.array(z.string()).default([]),
    image: z.string().optional(),
  }),
});

const areas = defineCollection({
  loader: file("src/data/areas.json"),
  schema: z.object({
    name: z.string(),
    county: z.string(),
    primary: z.boolean().default(false),
    zips: z.array(z.string()).default([]),
    blurb: z.string().optional(),
  }),
});

const reviews = defineCollection({
  loader: file("src/data/reviews.json"),
  schema: z.object({
    author: z.string(),
    location: z.string(),
    rating: z.number().min(1).max(5),
    source: z.string(),
    date: z.coerce.date(),
    service: z.string().optional(),
    body: z.string(),
    featured: z.boolean().default(false),
  }),
});

const faqs = defineCollection({
  loader: file("src/data/faqs.json"),
  schema: z.object({
    question: z.string(),
    answer: z.string(),
    topic: z.string().default("General"),
    home: z.boolean().default(false),
  }),
});

const team = defineCollection({
  loader: file("src/data/team.json"),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    since: z.number(),
    bio: z.string(),
    photo: z.string().optional(),
  }),
});

const specials = defineCollection({
  loader: file("src/data/specials.json"),
  schema: z.object({
    amount: z.string(),
    title: z.string(),
    details: z.string(),
    expires: z.string().optional(),
  }),
});

export const collections = { services, areas, reviews, faqs, team, specials };
