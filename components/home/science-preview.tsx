import { ArrowLink } from "@/components/ui/arrow-link";
import { science } from "@/content/science";

export function SciencePreview() {
  return (
    <section
      data-voice="science"
      aria-labelledby="science-preview"
      className="mt-section bg-sunk py-section"
    >
      <div className="wrap grid gap-x-8 gap-y-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 id="science-preview" className="text-title">
            Where I’m heading: computational science
          </h2>
          <p className="mt-6 max-w-narrow">{science.statement}</p>
          <p className="mt-4 max-w-narrow text-muted">
            These are areas I intend to explore, not completed research. My first projects are planned
            for 2027.
          </p>
          <div className="mt-6">
            <ArrowLink href="/science">What I plan to explore</ArrowLink>
          </div>
        </div>
        <ul className="border-t border-ink md:col-span-6 md:col-start-7">
          {science.interests.map((interest) => (
            <li key={interest.name} className="border-b border-rule py-3 font-serif text-subtitle">
              {interest.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
