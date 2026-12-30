import { ExperimentList } from "@/components/science/experiment-list";
import { PotentialExplorer } from "@/components/science/potential-explorer";
import { MeltingFieldDemo } from "@/components/simulation/melting-field-demo";
import { FactList } from "@/components/ui/fact-list";
import { Page } from "@/components/ui/page";
import { Section } from "@/components/ui/section";
import { TermList } from "@/components/ui/term-list";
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

export default async function SciencePage() {
  const [notes, projects] = await Promise.all([getScienceNotes(), experiments.all()]);

  return (
    <Page voice="science">
      <header className="wrap pt-14 md:pt-24">
        <h1 className="text-display">Computational science</h1>
        <div className="mt-8 grid gap-x-8 gap-y-6 border-t border-ink py-6 md:grid-cols-12 md:py-8">
          <p className="font-serif text-subtitle md:col-span-7">{science.statement}</p>
          <p className="text-small text-muted md:col-span-5">{science.status}</p>
        </div>
        <FactList
          facts={[
            { label: "Demonstrations", value: "Two, for teaching" },
            { label: "Areas to explore", value: `${science.interests.length}, all future interests` },
            {
              label: "Projects",
              value: projects.length > 0 ? String(projects.length) : "None yet, planned for 2027",
            },
          ]}
        />
      </header>

      <Section id="demonstrations" title="Two demonstrations">
        <p className="max-w-prose">
          Much of molecular simulation rests on simple rules applied many times. The first
          demonstration shows one rule and one pair of particles. The second applies the same rule to
          hundreds at once.
        </p>

        <figure className="mt-12">
          <h3 className="mb-6 text-subtitle">One pair</h3>
          <PotentialExplorer />
          <figcaption className="mt-6 max-w-prose text-small text-muted">
            A conceptual demonstration of the Lennard-Jones potential. This is not original research.
            Very close together, the particles push apart. Further away, they pull together, more and
            more weakly.
          </figcaption>
        </figure>

        <figure className="mt-20">
          <h3 className="mb-6 text-subtitle">Hundreds of particles</h3>
          <div className="h-[28rem] [&_.wrap]:px-0">
            <MeltingFieldDemo />
          </div>
          <figcaption className="mt-6 max-w-prose text-small text-muted">
            A conceptual demonstration of molecular dynamics, in two dimensions. This is not original
            research. One end is kept cold and the other hot, and the slider moves the line between
            them.
          </figcaption>
        </figure>

        <div className="mt-10">
          <TermList items={science.observations} />
        </div>
      </Section>

      <Section id="interests" title="Areas to explore">
        <p className="mb-8 max-w-prose">
          These are areas I intend to explore. The questions show the kind of problem each field works
          on. They aren’t findings or research I’ve carried out.
        </p>
        <TermList items={science.interests} />
      </Section>

      {notes.length > 0 && (
        <Section id="notes" title="Notes">
          <ArticleList articles={notes} headingLevel="h3" />
        </Section>
      )}

      <Section id="experiments" title="Experiments and projects">
        <ExperimentList experiments={projects} />
      </Section>
    </Page>
  );
}
