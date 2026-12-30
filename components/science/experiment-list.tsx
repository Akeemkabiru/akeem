import Link from "next/link";
import { science } from "@/content/science";
import { type ExperimentEntry, experimentStatusLabel } from "@/lib/content/experiments";

export function ExperimentList({ experiments }: { experiments: ExperimentEntry[] }) {
  if (experiments.length === 0) return <NoExperimentsYet />;

  return (
    <ul className="border-t border-ink">
      {experiments.map(({ slug, metadata }) => (
        <li key={slug} className="border-b border-rule">
          <Link href={`/science/experiments/${slug}`} prefetch className="group block py-6">
            <h3 className="text-subtitle underline decoration-transparent decoration-1 underline-offset-4 transition-colors group-hover:decoration-accent">
              {metadata.title}
            </h3>
            <p className="mt-2 max-w-prose font-serif">{metadata.question}</p>
            <p className="mt-2 text-small text-muted">{experimentStatusLabel[metadata.status]}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function NoExperimentsYet() {
  return (
    <div className="border-t border-ink pt-6">
      <p className="max-w-prose">
        There are no experiments here yet. The first projects are planned for 2027. An entry can cover:
      </p>
      <ol className="mt-6 max-w-prose columns-2 gap-x-8 font-serif">
        {science.recordFields.map((field) => (
          <li key={field} className="break-inside-avoid border-b border-rule py-2">
            {field}
          </li>
        ))}
      </ol>
    </div>
  );
}
