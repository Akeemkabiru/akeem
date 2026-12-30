import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/ui/article-body";
import { BackLink } from "@/components/ui/back-link";
import { JsonLd } from "@/components/ui/json-ld";
import { Page } from "@/components/ui/page";
import { ArticleList } from "@/components/writing/article-list";
import { PublishedDate } from "@/components/writing/published-date";
import { describeCategory, getRelatedArticles, writing } from "@/lib/content/writing";
import { formatDate } from "@/lib/format-date";
import { articleJsonLd, pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return writing.staticParams();
}

/**
 * All of this page belongs to its own URL, so there is no shared shell worth
 * showing first. Links to it use `prefetch`, which loads the whole static page.
 */
export const instant = false;

export async function generateMetadata({
  params,
}: PageProps<"/writing/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const article = await writing.find(slug);
  if (!article) return {};

  const { title, description, published, updated } = article.metadata;
  return pageMetadata({
    title,
    description,
    path: `/writing/${slug}`,
    article: { published, updated },
  });
}

export default async function ArticlePage({ params }: PageProps<"/writing/[slug]">) {
  const { slug } = await params;
  const article = await writing.find(slug);
  if (!article) notFound();

  const { metadata, readingMinutes } = article;
  const related = await getRelatedArticles(article);

  return (
    <Page voice={metadata.category === "computational-science" ? "science" : "software"}>
      <JsonLd data={articleJsonLd(article)} />
      <article>
        <header className="wrap pt-6 pb-14 md:pt-10 md:pb-20">
          <BackLink href="/writing">Research and writing</BackLink>
          <div className="mt-6 grid gap-x-8 lg:grid-cols-12">
            <div className="lg:col-span-9 lg:col-start-4">
              <h1 className="text-display">{metadata.title}</h1>
              <p className="mt-6 max-w-prose text-lead text-muted">{metadata.description}</p>
              <p className="mt-6 text-small text-muted">
                {describeCategory(metadata)}
                {" · "}
                <PublishedDate date={metadata.published} />
                {metadata.updated && ` · Updated ${formatDate(metadata.updated)}`}
                {` · ${readingMinutes} min read`}
              </p>
            </div>
          </div>
          {metadata.cover && (
            <Image
              {...metadata.cover}
              alt={metadata.cover.alt}
              sizes="100vw"
              preload
              className="mt-12 h-auto w-full rounded-small"
            />
          )}
        </header>
        <ArticleBody entry={article} />
      </article>

      {related.length > 0 && (
        <section aria-labelledby="related" className="wrap pt-section">
          <h2 id="related" className="mb-6 font-sans text-small font-semibold">
            Read next
          </h2>
          <ArticleList articles={related} headingLevel="h3" />
        </section>
      )}
    </Page>
  );
}
