// DRAFT: contains unverified content, not approved for publication. See CONTENT_VERIFICATION.md.

export interface NavItem {
  label: string;
  href: `/${string}`;
}

/** Sections that only join the navigation once they have something to show. */
export type OptionalSection = "/products" | "/writing";

export interface SocialLink {
  label: string;
  handle: string;
  href: string;
}

export const site = {
  name: "Akeem Kabiru",
  identity: ["Software Engineer", "Product Builder", "Computational Science"],
  description:
    "Akeem Kabiru is a software engineer and product builder with a background across healthcare, education and fintech and a growing interest in computational chemistry.",
  email: "kabby.dev@outlook.com",
} as const;

export const navigation: readonly NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "Science", href: "/science" },
  { label: "Products", href: "/products" },
  { label: "Writing", href: "/writing" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const socialLinks: readonly SocialLink[] = [
  {
    label: "LinkedIn",
    handle: "in/kabiruakeem",
    href: "https://linkedin.com/in/kabiruakeem",
  },
  {
    label: "GitHub",
    handle: "akeemkabiru",
    href: "https://github.com/akeemkabiru",
  },
];
