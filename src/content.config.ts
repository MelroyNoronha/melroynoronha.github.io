import { defineCollection, z } from "astro:content";
import { file, glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
  }),
});

const tracks = defineCollection({
  loader: file("./src/content/tracks.json"),
  schema: z.object({
    title: z.string(),
    project: z.enum(["Mel and the Dragon", "tronicDisease"]),
    date: z.coerce.date(),
    url: z.string().url(),
  }),
});

export const collections = { blog, tracks };
