import type { ReactNode } from "react";
import { ExperimentList } from "@/components/science/experiment-list";
import { PotentialExplorer } from "@/components/science/potential-explorer";
import { Page } from "@/components/ui/page";
import { ArticleList } from "@/components/writing/article-list";
import { science } from "@/content/science";
import { experiments } from "@/lib/content/experiments";
import { getScienceNotes } from "@/lib/content/writing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Computational science",
  description:
    "Areas of computational chemistry that Akeem Kabiru intends to explore, with first projects planned for 2027.",
  path: "/science",
});

interface JournalSectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

/** A heading in the margin and its content beside it, as in a printed journal. */
function JournalSection({ id, title, children }: JournalSectionProps) {
  return (
    <section
      aria-labelledby={id}
      className="wrap grid gap-x-8 gap-y-8 pt-section md:grid-cols-12"
    >
      <h2 id={id} className="text-title md:col-span-4">
        {title}
      </h2>
      <div className="min-w-0 md:col-span-8">{children}</div>
    </section>
  );
}

export default async function SciencePage() {
  const [notes, projects] = await Promise.all([getScienceNotes(), experiments.all()]);

  return (
    <Page voice="science">
      <header className="wrap pt-14 md:pt-24">
        <h1 className="text-display">Computational science</h1>
        <div className="mt-8 grid gap-x-8 gap-y-6 border-y border-ink py-6 md:grid-cols-12 md:py-8">
          <p className="font-serif text-subtitle md:col-span-7">{science.statement}</p>
          <p className="text-small text-muted md:col-span-5">{science.status}</p>
        </div>
      </header>

      <JournalSection id="interests" title="Areas to explore">
        <p className="mb-8 max-w-prose">
          These are areas I intend to explore. The questions show the kind of problem each field works
          on. They aren’t findings or research I’ve carried out.
        </p>
        <dl className="border-t border-ink">
          {science.interests.map((interest) => (
            <div
              key={interest.name}
              className="grid gap-x-8 gap-y-1 border-b border-rule py-5 sm:grid-cols-2"
            >
              <dt className="font-serif text-subtitle">{interest.name}</dt>
              <dd className="text-muted">{interest.question}</dd>
            </div>
          ))}
        </dl>
      </JournalSection>

      <JournalSection id="model" title="A teaching demonstration">
        <p className="mb-10 max-w-prose">
          Much of molecular simulation rests on simple rules applied many times. This is one of the
          oldest, the Lennard-Jones potential: how the energy of two particles changes with the
          distance between them. It also drives the field on the homepage.
        </p>
        <figure>
          <PotentialExplorer />
          <figcaption className="mt-6 max-w-prose text-small text-muted">
            A conceptual demonstration of the Lennard-Jones potential. This is not original research.
            Move along the curve to change the distance.
          </figcaption>
        </figure>
      </JournalSection>

      <JournalSection id="notes" title="Notes">
        {notes.length > 0 ? (
          <ArticleList articles={notes} headingLevel="h3" />
        ) : (
          <p className="border-t border-ink pt-6">No notes published yet.</p>
        )}
      </JournalSection>

      <JournalSection id="experiments" title="Experiments and projects">
        <ExperimentList experiments={projects} />
      </JournalSection>
    </Page>
  );
}
