import { z } from "zod";
import { defineCollection, type Entry } from "./collection";
import { imageSchema } from "./image";

const articleBase = z.object({
  /** Keeps the entry out of production until it is approved. */
  draft: z.boolean().default(false),
  title: z.string(),
  description: z.string(),
  /** The day it went public. Required once it is no longer a draft. */
  published: z.iso.date().optional(),
  updated: z.iso.date().optional(),
  cover: imageSchema.optional(),
});

const articleSchema = z
  .discriminatedUnion("category", [
    articleBase.extend({ category: z.literal("engineering") }),
    articleBase.extend({ category: z.literal("product") }),
    articleBase.extend({
      category: z.literal("computational-science"),
      noteType: z.enum([
        "technical-note",
        "research-summary",
        "explanation",
        "learning-progress",
        "mathematics",
        "computational-experiment",
      ]),
    }),
  ])
  .refine((article) => article.draft || article.published, {
    path: ["published"],
    message: "Required unless the article is a draft",
  });

export type ArticleMetadata = z.output<typeof articleSchema>;
export type ArticleEntry = Entry<ArticleMetadata>;

const categoryLabel: Record<ArticleMetadata["category"], string> = {
  engineering: "Engineering",
  product: "Product",
  "computational-science": "Computational science",
};

type NoteType = Extract<ArticleMetadata, { category: "computational-science" }>["noteType"];

const noteTypeLabel: Record<NoteType, string> = {
  "technical-note": "Technical note",
  "research-summary": "Research summary",
  explanation: "Explanation",
  "learning-progress": "Learning progress",
  mathematics: "Mathematics",
  "computational-experiment": "Computational experiment",
};

export function describeCategory(article: ArticleMetadata): string {
  const label = categoryLabel[article.category];
  return article.category === "computational-science"
    ? `${label}, ${noteTypeLabel[article.noteType].toLowerCase()}`
    : label;
}

export const writing = defineCollection({
  directory: "writing",
  schema: articleSchema,
  load: (slug) => import(`@/content/writing/${slug}.mdx`),
  compare: (a, b) =>
    (b.published ?? "").localeCompare(a.published ?? "") || a.title.localeCompare(b.title),
});

export async function getScienceNotes(): Promise<ArticleEntry[]> {
  const articles = await writing.all();
  return articles.filter(({ metadata }) => metadata.category === "computational-science");
}

/** Other articles, those in the same category first. */
export async function getRelatedArticles(
  { slug, metadata }: ArticleEntry,
  limit = 2,
): Promise<ArticleEntry[]> {
  const others = (await writing.all()).filter((article) => article.slug !== slug);
  const isSameCategory = (article: ArticleEntry) => article.metadata.category === metadata.category;
  return [
    ...others.filter(isSameCategory),
    ...others.filter((article) => !isSameCategory(article)),
  ].slice(0, limit);
}
