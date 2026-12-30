import Link from "next/link";
import { type ArticleEntry, describeCategory } from "@/lib/content/writing";
import { PublishedDate } from "./published-date";

interface ArticleListProps {
  articles: ArticleEntry[];
  headingLevel?: "h2" | "h3";
}

export function ArticleList({ articles, headingLevel: Heading = "h2" }: ArticleListProps) {
  return (
    <ul className="border-t border-ink">
      {articles.map(({ slug, metadata, readingMinutes }) => (
        <li
          key={slug}
          data-voice={metadata.category === "computational-science" ? "science" : "software"}
          className="border-b border-rule"
        >
          <Link
            href={`/writing/${slug}`}
            prefetch
            className="group grid gap-x-8 gap-y-3 py-8 md:grid-cols-9"
          >
            <div className="md:col-span-6">
              <Heading className="text-title underline decoration-transparent decoration-1 underline-offset-6 transition-colors group-hover:decoration-accent">
                {metadata.title}
              </Heading>
              <p className="mt-3 max-w-prose text-muted">{metadata.description}</p>
            </div>
            <p className="text-small text-muted md:col-span-3 md:pt-2">
              <span className="block text-ink">{describeCategory(metadata)}</span>
              <PublishedDate date={metadata.published} />
              {`, ${readingMinutes} min read`}
            </p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
