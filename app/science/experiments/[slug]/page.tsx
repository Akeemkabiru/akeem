import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArticleBody } from "@/components/ui/article-body";
import { BackLink } from "@/components/ui/back-link";
import { ExternalLink } from "@/components/ui/external-link";
import { FactList } from "@/components/ui/fact-list";
import { Page } from "@/components/ui/page";
import { experiments, experimentStatusLabel } from "@/lib/content/experiments";
import { formatDate } from "@/lib/format-date";
import { pageMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return experiments.staticParams();
}

/**
 * All of this page belongs to its own URL, so there is no shared shell worth
 * showing first. Links to it use `prefetch`, which loads the whole static page.
 */
export const instant = false;

type ExperimentPageProps = PageProps<"/science/experiments/[slug]">;

export async function generateMetadata({ params }: ExperimentPageProps): Promise<Metadata> {
  const { slug } = await params;
  const experiment = await experiments.find(slug);
  if (!experiment) return {};

  return pageMetadata({
    title: experiment.metadata.title,
    description: experiment.metadata.summary,
    path: `/science/experiments/${slug}`,
  });
}

export default async function ExperimentPage({ params }: ExperimentPageProps) {
  const { slug } = await params;
  const experiment = await experiments.find(slug);
  if (!experiment) notFound();

  const { title, question, summary, status, started, tools, repository } = experiment.metadata;

  return (
    <Page voice="science">
      <article>
        <header className="wrap pt-6 pb-16 md:pt-10 md:pb-24">
          <BackLink href="/science#experiments">Experiments and projects</BackLink>
          <h1 className="mt-6 text-display">{title}</h1>
          <div className="mt-8 mb-8 grid gap-x-8 gap-y-6 border-t border-ink pt-6 md:grid-cols-12">
            <p className="font-serif text-subtitle md:col-span-7">{question}</p>
            <p className="text-muted md:col-span-5">{summary}</p>
          </div>
          <FactList
            facts={[
              { label: "Status", value: experimentStatusLabel[status] },
              { label: "Started", value: started && formatDate(started) },
              { label: "Tools", value: tools.join(", ") },
              {
                label: "Source code",
                value: repository && <ExternalLink href={repository}>Repository</ExternalLink>,
              },
            ]}
          />
        </header>
        <ArticleBody entry={experiment} />
      </article>
    </Page>
  );
}
