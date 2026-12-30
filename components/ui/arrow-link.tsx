import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

interface ArrowLinkProps {
  href: string;
  children: ReactNode;
}

/** The site's one call to action: a plain link that leans the way it leads. */
export function ArrowLink({ href, children }: ArrowLinkProps) {
  return (
    <Link href={href} className="link group/arrow inline-flex items-center gap-2 py-2 font-medium">
      {children}
      <ArrowRight
        aria-hidden
        className="size-4 transition-transform group-hover/arrow:translate-x-1"
        strokeWidth={1.75}
      />
    </Link>
  );
}
