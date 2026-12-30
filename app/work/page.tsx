import { ArrowLink } from "@/components/ui/arrow-link";
import { Page } from "@/components/ui/page";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { TermList } from "@/components/ui/term-list";
import { ProjectChapter } from "@/components/work/project-chapter";
import { WorkFields } from "@/components/work/work-fields";
import { profile } from "@/content/profile";
import { work } from "@/lib/content/work";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software engineering",
  description: "Akeem Kabiru’s software engineering work across healthcare, education and fintech.",
  path: "/work",
});

export default async function WorkPage() {
  const projects = await work.all();

  return (
    <Page>
      <PageHeader title="Software engineering">
        <p>
          Work across healthcare, education and fintech, and what makes software in each of them
          difficult to get right.
        </p>
      </PageHeader>

      {projects.length > 0 ? (
        <div className="wrap space-y-24 md:space-y-36">
          {projects.map((project) => (
            <ProjectChapter key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="wrap">
          <WorkFields headingLevel="h2" />
          <p className="mt-14 max-w-prose text-muted">
            Case studies are in preparation. Each will be published once its details are confirmed
            and can be shared.
          </p>
        </div>
      )}

      <Section id="experience" title="What I work with">
        <TermList items={profile.experience} />
        <p className="mt-4 text-small text-muted">My depth varies between these.</p>
        <div className="mt-6">
          <ArrowLink href="/contact">Talk to me about a project</ArrowLink>
        </div>
      </Section>
    </Page>
  );
}
