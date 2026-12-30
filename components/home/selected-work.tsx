import { ProjectFeature } from "@/components/work/project-feature";
import { ArrowLink } from "@/components/ui/arrow-link";
import { work } from "@/lib/content/work";

const FEATURED = 3;

export async function SelectedWork() {
  const [lead, ...rest] = (await work.all()).slice(0, FEATURED);
  if (!lead) return null;

  return (
    <section aria-labelledby="selected-work" className="wrap pt-section">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 md:mb-14">
        <h2 id="selected-work" className="text-title">
          Selected work
        </h2>
        <ArrowLink href="/work">All software projects</ArrowLink>
      </div>
      <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 md:gap-y-24">
        <div className="md:col-span-2">
          <ProjectFeature project={lead} layout="wide" />
        </div>
        {rest.map((project) => (
          <ProjectFeature key={project.slug} project={project} layout="narrow" />
        ))}
      </div>
    </section>
  );
}
