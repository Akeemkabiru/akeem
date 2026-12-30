"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";

interface NavLinkProps extends ComponentProps<typeof Link> {
  href: string;
}

/** A link that marks itself as current for its own page and anything beneath it. */
export function NavLink({ href, ...props }: NavLinkProps) {
  const pathname = usePathname();
  const isCurrent = pathname === href || pathname.startsWith(`${href}/`);

  return <Link href={href} aria-current={isCurrent ? "page" : undefined} {...props} />;
}
