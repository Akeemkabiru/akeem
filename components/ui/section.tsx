import type { ReactNode } from "react";

interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

/** A heading in the margin with its content beside it: the site's standard section. */
export function Section({ id, title, children }: SectionProps) {
  return (
    <section aria-labelledby={id} className="wrap grid gap-x-8 gap-y-8 pt-section md:grid-cols-12">
      <h2 id={id} className="text-title md:col-span-4">
        {title}
      </h2>
      <div className="min-w-0 md:col-span-8">{children}</div>
    </section>
  );
}
