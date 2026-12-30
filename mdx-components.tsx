import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { AreaGrid } from "@/components/mdx/area-grid";
import { Figure } from "@/components/mdx/figure";
import { Screenshot } from "@/components/mdx/screenshot";
import { StateTable } from "@/components/mdx/state-table";
import { StepFlow } from "@/components/mdx/step-flow";
import { PotentialExplorer } from "@/components/science/potential-explorer";
import { AuthorNote } from "@/components/ui/author-note";
import { ExternalLink } from "@/components/ui/external-link";
import { TermList } from "@/components/ui/term-list";

/** Available in every MDX file without an import. */
const components = {
  a: ({ href = "", children }) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href} prefetch className="link">
        {children}
      </Link>
    ) : (
      <ExternalLink href={href}>{children}</ExternalLink>
    ),
  AreaGrid,
  AuthorNote,
  Figure,
  PotentialExplorer,
  Screenshot,
  StateTable,
  StepFlow,
  TermList,
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
