import type { ReactNode } from "react";

interface AuthorNoteProps {
  /** Long notes carry a title and stay folded, so a draft can still be read as a page. */
  title?: string;
  children: ReactNode;
}

/**
 * A reminder of a fact only Akeem can supply, or text he hasn't confirmed. Shown
 * while developing and never in a production build.
 */
export function AuthorNote({ title, children }: AuthorNoteProps) {
  if (process.env.NODE_ENV !== "development") return null;

  const frame = "my-6 max-w-prose border border-dashed border-accent p-4 text-small";
  if (!title) {
    return (
      <aside className={frame}>
        <strong className="text-accent">For your review. </strong>
        {children}
      </aside>
    );
  }
  return (
    <details className={frame}>
      <summary className="cursor-pointer">
        <strong className="text-accent">For your review. </strong>
        {title}
      </summary>
      <div className="mt-4 space-y-3">{children}</div>
    </details>
  );
}
