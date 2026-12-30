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

function Lines({ items }: { items: string[] }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const project = await work.find(slug);
  if (!project) notFound();

  const { title, summary, sector, focus, stack, status, website } = project.metadata;
  const projects = await work.all();
  const position = projects.findIndex((candidate) => candidate.slug === slug);
  const next = projects[(position + 1) % projects.length];

  return (
    <Page>
      <article>
        <header className="wrap pt-6 md:pt-10">
          <BackLink href="/work">Software engineering</BackLink>
          <div className="mt-6 grid gap-x-8 gap-y-5 pb-10 md:grid-cols-12 md:pb-14">
            <h1 className="text-display md:col-span-5">{title}</h1>
            <p className="max-w-prose text-lead text-muted md:col-span-7 md:pt-1.5">{summary}</p>
          </div>
          <ProjectCover project={project} sizes="100vw" shape="banner" />
          <div className="mt-8 mb-16 md:mb-24">
            <FactList
              facts={[
                { label: "Sector", value: sector },
                { label: "Status", value: status && workStatusLabel[status] },
                { label: "Focus", value: <Lines items={focus} /> },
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
            className="group flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-t border-ink pt-6"
          >
            <span className="text-small text-muted">Next case study</span>
            <span className="text-title font-semibold underline decoration-transparent decoration-2 underline-offset-6 transition-colors group-hover:decoration-accent">
              {next.metadata.title}
            </span>
          </Link>
        </nav>
      )}
    </Page>
  );
}
