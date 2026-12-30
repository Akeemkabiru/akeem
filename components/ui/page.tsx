import { type ReactNode, ViewTransition } from "react";

interface PageProps {
  /** Which half of the work this page belongs to; sets the heading typeface. */
  voice?: "software" | "science";
  children: ReactNode;
}

/** Wraps every page: the main landmark, its voice, and the crossfade between routes. */
export function Page({ voice = "software", children }: PageProps) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="content" data-voice={voice} tabIndex={-1} className="outline-none">
        {children}
      </main>
    </ViewTransition>
  );
}
