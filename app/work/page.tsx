import Link from "next/link";
import { Page } from "@/components/ui/page";
import { PageHeader } from "@/components/ui/page-header";
import { ProjectCover } from "@/components/work/project-cover";
import { work } from "@/lib/content/work";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software engineering",
  description:
    "Akeem Kabiru’s software engineering work across healthcare, education and fintech.",
  path: "/work",
});

export default async function WorkPage() {
  const projects = await work.all();

  return (
    <Page>
      <PageHeader title="Software engineering">
        <p>
          Case studies from healthcare, education and fintech: what each product covers and the
          engineering work around it.
        </p>
      </PageHeader>
      {projects.length === 0 && (
        <p className="wrap text-muted">No case studies are published yet.</p>
      )}
      <ul className="wrap">
        {projects.map((project) => {
          const { title, sector, summary, focus } = project.metadata;
          return (
            <li key={project.slug} className="border-t border-ink">
              <Link
                href={`/work/${project.slug}`}
                prefetch
                className="group grid gap-x-8 gap-y-6 py-8 md:grid-cols-12 md:py-10"
              >
                <div className="md:col-span-4">
                  <ProjectCover project={project} sizes="(min-width: 52rem) 30vw, 100vw" />
                </div>
                <div className="md:col-span-5">
                  <h2 className="text-title underline decoration-transparent decoration-2 underline-offset-6 transition-colors group-hover:decoration-accent">
                    {title}
                  </h2>
                  <p className="mt-1 text-small text-muted">{sector}</p>
                  <p className="mt-4 max-w-narrow">{summary}</p>
                </div>
                <ul className="text-small text-muted md:col-span-3 md:pt-2">
                  {focus.map((item) => (
                    <li key={item} className="py-1">
                      {item}
                    </li>
                  ))}
                </ul>
              </Link>
            </li>
          );
        })}
      </ul>
    </Page>
  );
}
