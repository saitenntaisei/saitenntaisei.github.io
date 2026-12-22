import { defineCollection } from "astro:content";
import { file } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: file("src/content/projects.json"),
  schema: z.object({
    id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: z.string(),
    stack: z.array(z.object({
      type: z.enum(["Hardware", "Lang"]),
      member: z.string(),
    })),
    software: z.url(),
    hardware: z.url(),
    media: z.object({
      type: z.enum(["image", "video"]),
      src: z.string().startsWith("/material/"),
      alt: z.string(),
    }),
  }),
});

export const collections = { projects };
