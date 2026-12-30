import { z } from "zod";
import { defineCollection, type Entry } from "./collection";
import { imageSchema } from "./image";

/** A drawn schematic stands in until there is a real screenshot to show. */
const coverSchema = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("schematic"),
    name: z.enum(["platform-modules", "exam-continuity", "payment-connections"]),
    caption: z.string(),
  }),
  imageSchema.extend({ kind: z.literal("image") }),
]);

const workSchema = z.object({
  /** Keeps the entry out of production until it is approved. */
  draft: z.boolean().default(false),
  title: z.string(),
  summary: z.string(),
  sector: z.string(),
  /** Position in lists; the lowest leads the homepage. */
  order: z.number(),
  focus: z.array(z.string()).min(1),
  stack: z.array(z.string()).default([]),
  status: z.enum(["in-development", "live", "archived"]).optional(),
  website: z.url().optional(),
  cover: coverSchema,
});

export type WorkMetadata = z.output<typeof workSchema>;
export type WorkCover = WorkMetadata["cover"];
export type WorkEntry = Entry<WorkMetadata>;

export const workStatusLabel: Record<NonNullable<WorkMetadata["status"]>, string> = {
  "in-development": "In development",
  live: "Live",
  archived: "Archived",
};

export const work = defineCollection({
  directory: "work",
  schema: workSchema,
  load: (slug) => import(`@/content/work/${slug}.mdx`),
  compare: (a, b) => a.order - b.order,
});
