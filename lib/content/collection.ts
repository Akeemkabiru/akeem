import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import GithubSlugger from "github-slugger";
import type { MDXContent } from "mdx/types";
import { cache } from "react";
import type { z } from "zod";

const WORDS_PER_MINUTE = 220;

/** Drafts can be read while developing or in `npm run preview`, and are never in a normal build. */
const SHOW_DRAFTS =
  process.env.NODE_ENV === "development" || process.env.INCLUDE_DRAFTS === "1";

/** Next.js needs at least one path per dynamic route; this one renders as not found. */
const NOTHING_PUBLISHED = [{ slug: "none-published" }];

interface MdxModule {
  default: MDXContent;
  metadata: unknown;
}

export interface Heading {
  id: string;
  text: string;
}

export interface Entry<Metadata> {
  slug: string;
  metadata: Metadata;
  headings: Heading[];
  readingMinutes: number;
  Content: MDXContent;
}

export interface Collection<Metadata> {
  /** Paths to prerender, for `generateStaticParams`. */
  staticParams: () => Promise<{ slug: string }[]>;
  all: () => Promise<Entry<Metadata>[]>;
  /** Resolves to null when no file has that slug, or when it may not be shown. */
  find: (slug: string) => Promise<Entry<Metadata> | null>;
}

interface CollectionOptions<Schema extends z.ZodType<{ draft: boolean }>> {
  /** Folder under `content/`. Files starting with an underscore are ignored. */
  directory: string;
  schema: Schema;
  /** The import must be written at the call site so the bundler can see its folder. */
  load: (slug: string) => Promise<MdxModule>;
  compare: (a: z.output<Schema>, b: z.output<Schema>) => number;
}

/** A folder of MDX files, each exporting `metadata` that is checked against a schema. */
export function defineCollection<Schema extends z.ZodType<{ draft: boolean }>>({
  directory,
  schema,
  load,
  compare,
}: CollectionOptions<Schema>): Collection<z.output<Schema>> {
  const root = path.join(process.cwd(), "content", directory);

  const files = cache(() =>
    readdirSync(root)
      .filter((file) => file.endsWith(".mdx") && !file.startsWith("_"))
      .map((file) => path.basename(file, ".mdx")),
  );

  const find = cache(async (slug: string) => {
    if (!files().includes(slug)) return null;

    const { default: Content, metadata } = await load(slug);
    const parsed = schema.safeParse(metadata);
    if (!parsed.success) {
      throw new Error(
        `Invalid metadata in content/${directory}/${slug}.mdx\n${parsed.error.message}`,
      );
    }

    if (parsed.data.draft && !SHOW_DRAFTS) return null;

    const source = readFileSync(path.join(root, `${slug}.mdx`), "utf8");
    return {
      slug,
      metadata: parsed.data,
      headings: extractHeadings(source),
      readingMinutes: estimateReadingMinutes(source),
      Content,
    };
  });

  const all = cache(async () => {
    const entries = await Promise.all(files().map(find));
    return entries
      .filter((entry) => entry !== null)
      .sort((a, b) => compare(a.metadata, b.metadata));
  });

  const staticParams = async () => {
    const entries = await all();
    return entries.length > 0 ? entries.map(({ slug }) => ({ slug })) : NOTHING_PUBLISHED;
  };

  return { staticParams, all, find };
}

function withoutCodeBlocks(source: string): string {
  return source.replace(/^```[\s\S]*?^```/gm, "");
}

/** Second-level headings, with the same ids rehype-slug gives them in the page. */
function extractHeadings(source: string): Heading[] {
  const slugger = new GithubSlugger();
  return [...withoutCodeBlocks(source).matchAll(/^(#{1,6}) (.+)$/gm)]
    .map(([, level, text]) => ({ level: level.length, text, id: slugger.slug(text) }))
    .filter((heading) => heading.level === 2)
    .map(({ id, text }) => ({ id, text }));
}

function estimateReadingMinutes(source: string): number {
  const words = withoutCodeBlocks(source).split(/\s+/).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}
