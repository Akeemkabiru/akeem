import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { WorkEntry } from "@/lib/content/work";
import { ProjectCover } from "./project-cover";

/** One project on the Work page: its diagram at full size, with what the work covered. */
export function ProjectChapter({ project }: { project: WorkEntry }) {
  const { title, sector, summary, focus, stack } = project.metadata;

  return (
    <article id={project.slug} className="border-t-2 border-ink pt-6 md:pt-8">
      <Link
        href={`/work/${project.slug}`}
        prefetch
        className="group grid gap-x-8 gap-y-8 md:grid-cols-12"
      >
        <div className="flex flex-col md:col-span-4">
          <h2 className="block-link-title text-display">{title}</h2>
          <p className="mt-2 text-muted">{sector}</p>
          <p className="mt-6 max-w-narrow">{summary}</p>
          <p className="mt-6 inline-flex items-center gap-2 font-medium md:mt-auto md:pt-6">
            Read the case study
            <ArrowRight
              aria-hidden
              className="size-4 transition-transform group-hover:translate-x-1"
              strokeWidth={1.75}
            />
          </p>
        </div>
        <div className="md:col-span-8">
          <ProjectCover project={project} sizes="(min-width: 52rem) 62vw, 100vw" />
        </div>
      </Link>
      <div className="mt-6 grid gap-x-8 text-small md:grid-cols-12">
        <ul className="grid gap-x-8 sm:grid-cols-2 md:col-span-8 md:col-start-5">
          {focus.map((item) => (
            <li key={item} className="border-t border-rule py-3">
              {item}
            </li>
          ))}
        </ul>
        {stack.length > 0 && (
          <p className="border-t border-rule pt-3 text-muted md:col-span-8 md:col-start-5">
            Built with {stack.join(", ")}
          </p>
        )}
      </div>
    </article>
  );
}
