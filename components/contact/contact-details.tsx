import { ExternalLink } from "@/components/ui/external-link";
import { site, socialLinks } from "@/content/site";
import { CopyEmail } from "./copy-email";

export function ContactDetails() {
  return (
    <div>
      <a
        href={`mailto:${site.email}`}
        className="link text-[clamp(1.375rem,0.6rem+3.6vw,3.5rem)] leading-tight font-semibold tracking-tight"
      >
        {site.email}
      </a>
      <div className="mt-3">
        <CopyEmail email={site.email} />
      </div>
      <dl className="mt-10 grid max-w-prose border-t border-rule sm:grid-cols-2 sm:gap-x-8 sm:border-0">
        {socialLinks.map((link) => (
          <div key={link.href} className="border-b border-rule py-4 sm:border-t sm:border-b-0">
            <dt className="text-small text-muted">{link.label}</dt>
            <dd>
              <ExternalLink href={link.href}>{link.handle}</ExternalLink>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
