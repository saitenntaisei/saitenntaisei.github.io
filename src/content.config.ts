import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const identifier = z.string().regex(/^[A-Za-z_][A-Za-z0-9_]*$/);
const members = z.array(identifier).refine(
  (items) => new Set(items).size === items.length,
  "Duplicate enum member",
);

const experienceBase = z.object({
  company: z.string().min(1),
  year: z.int(),
  month: z.enum([
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December",
  ]),
});

const experience = z.union([
  experienceBase.extend({
    unit: z.enum(["days", "weeks"]),
    duration: z.int().positive(),
  }),
  experienceBase.extend({
    unit: z.never().optional(),
    duration: z.literal("present"),
  }),
]);

const project = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
  title: z.string(),
  stack: z.array(z.object({
    type: z.enum(["Hardware", "Lang"]),
    member: identifier,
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
      enums: z.record(identifier, members).refine(
        (enums) => ["Hardware", "Lang", "Tool"].every((name) => Object.hasOwn(enums, name)),
        "Hardware, Lang and Tool are required by project.h",
      ),
      skills: z.array(z.object({
        type: z.enum(["Lang", "Tool"]),
        member: identifier,
      })),
    }).superRefine(({ enums, skills }, ctx) => {
      skills.forEach(({ type, member }, i) => {
        if (!enums[type]?.includes(member)) {
          ctx.addIssue({
            code: "custom",
            path: ["skills", i, "member"],
            message: `Unknown ${type}::${member} in skills.yaml`,
          });
        }
      });
    }),
  }),
  experience: defineCollection({
    loader: glob({ base: "./src/content", pattern: "experience.yaml" }),
    schema: z.object({
      internships: z.array(experience),
      partTimeJobs: z.array(experience),
    }),
  }),
  profile: defineCollection({
    loader: glob({ base: "./src/content", pattern: "profile.yaml" }),
    schema: z.object({
      name: z.string().min(1),
      school: z.string().min(1),
      grade: identifier,
      affiliations: z.array(z.string().min(1)),
      socials: z.array(z.object({
        label: z.string().min(1),
        href: z.url({ protocol: /^https?$/ }),
        src: z.string().startsWith("/"),
        invert: z.boolean().default(false),
      })),
    }),
  }),
};
