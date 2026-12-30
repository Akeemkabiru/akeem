import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="group/back inline-flex items-center gap-2 py-2 text-small text-muted transition-colors hover:text-ink"
    >
      <ArrowLeft
        aria-hidden
        className="size-4 transition-transform group-hover/back:-translate-x-1"
        strokeWidth={1.75}
      />
      {children}
    </Link>
  );
}
