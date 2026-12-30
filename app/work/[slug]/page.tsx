import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/ui/article-body";
import { BackLink } from "@/components/ui/back-link";
import { ExternalLink } from "@/components/ui/external-link";
import { FactList } from "@/components/ui/fact-list";
import { Page } from "@/components/ui/page";
import { ProjectCover } from "@/components/work/project-cover";
import { work, workStatusLabel } from "@/lib/content/work";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return work.staticParams();
}

/**
 * All of this page belongs to its own URL, so there is no shared shell worth
 * showing first. Links to it use `prefetch`, which loads the whole static page.
 */
export const instant = false;

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = await work.find(slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.metadata.title} case study`,
    description: project.metadata.summary,
    path: `/work/${slug}`,
  });
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = await work.find(slug);
  if (!project) notFound();

  const { title, summary, sector, stack, status, website, cover } = project.metadata;
  const projects = await work.all();
  const position = projects.findIndex((candidate) => candidate.slug === slug);
  const next = projects[(position + 1) % projects.length];

  return (
    <Page>
      <article>
        <header className="wrap pt-6 md:pt-10">
          <BackLink href={`/work#${slug}`}>Software engineering</BackLink>
          <div className="mt-6 grid gap-x-8 gap-y-5 pb-10 md:grid-cols-12 md:pb-14">
            <h1 className="text-display md:col-span-5">{title}</h1>
            <p className="max-w-prose text-lead text-muted md:col-span-7 md:pt-1.5">{summary}</p>
          </div>
          <figure>
            <ProjectCover project={project} sizes="100vw" shape="banner" />
            {cover.kind === "schematic" && (
              <figcaption className="mt-4 max-w-prose text-small text-muted">
                {cover.caption}
              </figcaption>
            )}
          </figure>
          <div className="mt-10 mb-16 md:mb-24">
            <FactList
              facts={[
                { label: "Sector", value: sector },
                { label: "Status", value: status && workStatusLabel[status] },
                { label: "Technology", value: stack.join(", ") },
                {
                  label: "Website",
                  value: website && (
                    <ExternalLink href={website}>{new URL(website).hostname}</ExternalLink>
                  ),
                },
              ]}
            />
          </div>
        </header>
        <ArticleBody entry={project} />
      </article>

      {next.slug !== slug && (
        <nav aria-label="Next case study" className="wrap pt-section">
          <Link
            href={`/work/${next.slug}`}
            prefetch
            className="group grid items-end gap-x-8 gap-y-6 border-t-2 border-ink pt-6 md:grid-cols-12"
          >
            <div className="md:col-span-8">
              <p className="text-small text-muted">Next case study</p>
              <p className="block-link-title mt-1 text-display font-semibold">
                {next.metadata.title}
              </p>
              <p className="mt-3 max-w-prose text-muted">{next.metadata.summary}</p>
            </div>
            <div className="md:col-span-4">
              <ProjectCover project={next} sizes="(min-width: 52rem) 30vw, 100vw" />
            </div>
          </Link>
        </nav>
      )}
    </Page>
  );
}
