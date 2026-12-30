import type { ReactNode } from "react";

interface FigureProps {
  caption: string;
  children: ReactNode;
}

export function Figure({ caption, children }: FigureProps) {
  return (
    <figure>
      {children}
      <figcaption className="mt-4 max-w-prose text-small text-muted">{caption}</figcaption>
    </figure>
  );
}
