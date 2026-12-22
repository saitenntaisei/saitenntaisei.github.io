import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const project = z.object({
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
});

export const collections = {
  projects: defineCollection({
    loader: glob({ base: "./src/content", pattern: "projects.yaml" }),
    schema: z.array(project)
      .refine((items) => new Set(items.map(({ id }) => id)).size === items.length, "Duplicate project ID")
      .transform((items) => items.toSorted((a, b) => a.id.localeCompare(b.id))),
  }),
  skills: defineCollection({
    loader: glob({ base: "./src/content", pattern: "skills.yaml" }),
    schema: z.object({
      languages: z.array(z.string().min(1)),
      tools: z.array(z.string().min(1)),
    }),
  }),
};
