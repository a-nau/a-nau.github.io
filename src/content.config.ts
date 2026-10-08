import { defineCollection, reference } from "astro:content"
import { file, glob } from "astro/loaders"
import { z } from "astro/zod"

import { ProfileLinkConfigSchema } from "@/schemas"

import { createLocalDate } from "@/lib/date-utils"
import { PROJECT_STATUSES, PROJECT_TAGS } from "@/lib/project-taxonomy"
import {
  dedupLowerCase,
  slugify,
} from "@/lib/string-manipulation"

const yearMonthDateSchema = z
  .union([z.date(), z.string().transform(createLocalDate)])
  .describe("Should be valid YYYY-MM format.")

const dateSchema = z
  .union([z.date(), z.string().transform(createLocalDate)])
  .refine((date) => !Number.isNaN(date.getTime()), {
    error: "Invalid date format. Must be YYYY-MM-DD or ISO datetime format.",
  })

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: ({ image }) =>
    z
      .object({
        title: z.string(),
        description: z.string().max(200).optional(),
        createdAt: dateSchema,
        updatedAt: dateSchema.optional(),
        order: z.number().optional(),
        image: image().optional(),
        tags: z
          .array(z.string())
          .default([])
          .transform((arr) => dedupLowerCase(arr).map((tag) => slugify(tag))),
        authors: z.array(reference("people")).default([]),
        draft: z.boolean().default(false),
        stage: z.enum(["seedling", "budding", "evergreen"]).optional(),
        audience: z.string().max(300).optional(),
      })
      .refine(
        (data) =>
          !data.createdAt || !data.updatedAt || data.updatedAt > data.createdAt,
        {
          error: "Modified date must be after published date",
        },
      ),
})

const people = defineCollection({
  loader: file("./src/content/people.toml"),
  schema: ({ image }) =>
    z.object({
      id: z.string(),
      name: z.string(),
      pronouns: z.string().optional(),
      avatar: z
        .union([z.url(), z.string().startsWith("/"), image()])
        .optional()
        .describe(
          "Avatar URL, /public path, or path to a local image relative to src/content/ (optimized at build).",
        ),
      bio: z.string().max(200).optional(),
      affiliation: z.string().max(100).optional(),
      links: ProfileLinkConfigSchema,
    }),
})

const projects = defineCollection({
  loader: file("./src/content/projects.yml"),
  schema: z.object({
    id: z.string(),
    title: z.string(),
    repo: z.string().regex(/^[\w.-]+\/[\w.-]+$/, "Use owner/name"),
    /** "active" = currently working on / maintaining; "earlier" otherwise */
    status: z
      .enum(Object.keys(PROJECT_STATUSES) as [keyof typeof PROJECT_STATUSES])
      .default("earlier"),
    tags: z.array(z.enum(PROJECT_TAGS)).min(1),
    description: z.string(),
    paper: z.string().optional(),
    url: z.url().optional(),
    pypi: z.string().optional(),
    ci: z.string().optional(),
    colab: z.url().optional(),
  }),
})

const publications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    date: dateSchema,
    /** Author names in order; a trailing `*` marks equal contribution. */
    authors: z.array(z.string()).min(1),
    /** Short venue shown on cards, e.g. "WACV" (the year comes from `date`). */
    venue: z.string(),
    /** Full venue / citation line shown on the detail page. */
    reference: z.string().optional(),
    paper: z.url().optional(),
    arxiv: z.url().optional(),
    doi: z.url().optional(),
    code: z.url().optional(),
    venueUrl: z.url().optional(),
    image: z.string().startsWith("/").optional(),
    keywords: z.array(z.string()).default([]),
    selected: z.boolean().default(false),
    award: z.string().optional(),
    /** Official BibTeX entry; enables the "BibTeX" copy button. */
    bibtex: z.string().optional(),
  }),
})

const updates = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/updates" }),
  schema: z.object({}),
})

const experience = defineCollection({
  loader: file("./src/content/experience.json"),
  schema: z.object({
    category: z.enum(["research", "education", "teaching"]),
    title: z.string(),
    org: z.string(),
    orgUrl: z.url().optional(),
    startDate: yearMonthDateSchema,
    endDate: yearMonthDateSchema.optional(),
    location: z.string().optional(),
    description: z.string().optional(),
  }),
})

export const collections = {
  blog,
  experience,
  people,
  projects,
  publications,
  updates,
}
