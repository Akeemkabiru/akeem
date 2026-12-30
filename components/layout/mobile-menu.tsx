"use client";

import { useRef } from "react";
import { type NavItem, site } from "@/content/site";
import { NavLink } from "./nav-link";

const MENU_ID = "site-menu";

/** Built on the native popover, which supplies Escape, focus return and the top layer. */
export function MobileMenu({ items }: { items: NavItem[] }) {
  const menu = useRef<HTMLDivElement>(null);
  const close = () => menu.current?.hidePopover();

  return (
    <div className="md:hidden">
      <button
        type="button"
        popoverTarget={MENU_ID}
        className="-mr-2 h-11 px-2 text-small font-medium"
      >
        Menu
      </button>
      <div
        ref={menu}
        id={MENU_ID}
        popover="auto"
        className="fixed inset-0 size-full max-h-none max-w-none overflow-y-auto bg-paper text-ink"
      >
        <div className="wrap flex min-h-full flex-col pb-8">
          <div className="flex h-header shrink-0 items-center justify-between">
            <span className="font-semibold">{site.name}</span>
            <button
              type="button"
              popoverTarget={MENU_ID}
              popoverTargetAction="hide"
              className="-mr-2 h-11 px-2 text-small font-medium"
            >
              Close
            </button>
          </div>
          <nav aria-label="Main" className="mt-8">
            <ul>
              {items.map((item) => (
                <li key={item.href} className="border-b border-rule">
                  <NavLink
                    href={item.href}
                    onClick={close}
                    className="block py-4 text-title font-semibold aria-[current=page]:text-accent"
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <a href={`mailto:${site.email}`} className="link mt-auto self-start pt-10 text-small">
            {site.email}
          </a>
        </div>
      </div>
    </div>
  );
}
