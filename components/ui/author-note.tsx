import type { ReactNode } from "react";

/**
 * A reminder of a fact only Akeem can supply. Shown while developing and never
 * in production, so a gap can be marked in place without visitors seeing it.
 */
export function AuthorNote({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV !== "development") return null;

  return (
    <aside className="my-8 max-w-prose border border-dashed border-accent p-4 text-small">
      <strong className="text-accent">Needs your input (hidden in production). </strong>
      {children}
    </aside>
  );
}
