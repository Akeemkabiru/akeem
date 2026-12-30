import Link from "next/link";
import { ExternalLink } from "@/components/ui/external-link";
import { site, socialLinks } from "@/content/site";
import { getNavigation } from "@/lib/navigation";

export async function SiteFooter() {
  const navigation = await getNavigation();

  return (
    <footer className="mt-section border-t border-rule">
      <div className="wrap grid gap-10 py-12 text-small md:grid-cols-12 md:py-16">
        <div className="md:col-span-5">
          <p className="font-semibold">{site.name}</p>
          <p className="mt-1 text-muted">{site.identity.join(" · ")}</p>
        </div>
        <nav aria-label="Footer" className="md:col-span-4">
          <ul className="grid max-w-64 grid-cols-2 gap-x-8">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="block py-1 text-muted transition-colors hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="md:col-span-3">
          {socialLinks.map((link) => (
            <li key={link.href} className="py-1">
              <ExternalLink href={link.href}>{link.label}</ExternalLink>
            </li>
          ))}
          <li className="py-1">
            <a href={`mailto:${site.email}`} className="link">
              {site.email}
            </a>
          </li>
        </ul>
      </div>
      <div className="wrap pb-10">
        <p className="max-w-prose text-caption text-muted">
          Software is set in Schibsted Grotesk. Science is set in STIX Two, a typeface drawn for
          scientific journals.
        </p>
      </div>
    </footer>
  );
}
