import { z } from "zod";
import { defineCollection, type Entry } from "./collection";

const experimentSchema = z.object({
  /** Keeps the entry out of production until it is approved. */
  draft: z.boolean().default(false),
  title: z.string(),
  /** The scientific question, phrased as one. */
  question: z.string().endsWith("?"),
  summary: z.string(),
  status: z.enum(["planned", "in-progress", "completed"]),
  started: z.iso.date().optional(),
  tools: z.array(z.string()).default([]),
  repository: z.url().optional(),
});

export type ExperimentMetadata = z.output<typeof experimentSchema>;
export type ExperimentEntry = Entry<ExperimentMetadata>;

const statusOrder = ["in-progress", "completed", "planned"] as const;

export const experimentStatusLabel: Record<ExperimentMetadata["status"], string> = {
  planned: "Planned",
  "in-progress": "In progress",
  completed: "Completed",
};

export const experiments = defineCollection({
  directory: "experiments",
  schema: experimentSchema,
  load: (slug) => import(`@/content/experiments/${slug}.mdx`),
  compare: (a, b) => statusOrder.indexOf(a.status) - statusOrder.indexOf(b.status),
});
