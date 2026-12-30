import Link from "next/link";
import { navigation, site } from "@/content/site";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="header-rule sticky top-0 z-10 border-b border-rule bg-paper [view-transition-name:site-header]">
      <div className="wrap flex h-header items-center justify-between gap-6">
        <Link href="/" className="font-semibold tracking-tight whitespace-nowrap">
          {site.name}
        </Link>
        <div className="flex items-center gap-2">
          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex">
              {navigation.map((item) => (
                <li key={item.href}>
                  <NavLink
                    href={item.href}
                    className="block px-3 py-2.5 text-small text-muted decoration-accent decoration-2 underline-offset-8 transition-colors hover:text-ink aria-[current=page]:text-ink aria-[current=page]:underline"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <ThemeToggle />
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
