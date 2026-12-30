import Link from "next/link";
import type { WorkEntry } from "@/lib/content/work";
import { ProjectCover } from "./project-cover";

interface ProjectFeatureProps {
  project: WorkEntry;
  /** `wide` sets the text beside the cover; `narrow` sets it beneath. */
  layout: "wide" | "narrow";
}

const layouts = {
  wide: {
    link: "grid items-end gap-x-8 gap-y-6 md:grid-cols-12",
    cover: "md:col-span-8",
    text: "md:col-span-4",
    sizes: "(min-width: 52rem) 62vw, 100vw",
  },
  narrow: {
    link: "block",
    cover: "",
    text: "mt-6",
    sizes: "(min-width: 52rem) 46vw, 100vw",
  },
} as const;

export function ProjectFeature({ project, layout }: ProjectFeatureProps) {
  const { title, sector, summary } = project.metadata;
  const styles = layouts[layout];

  return (
    <article>
      <Link href={`/work/${project.slug}`} prefetch className={`group ${styles.link}`}>
        <div className={styles.cover}>
          <ProjectCover project={project} sizes={styles.sizes} />
        </div>
        <div className={styles.text}>
          <h3 className="text-title underline decoration-transparent decoration-2 underline-offset-6 transition-colors group-hover:decoration-accent">
            {title}
          </h3>
          <p className="mt-1 text-small text-muted">{sector}</p>
          <p className="mt-4 max-w-narrow">{summary}</p>
        </div>
      </Link>
    </article>
  );
}
