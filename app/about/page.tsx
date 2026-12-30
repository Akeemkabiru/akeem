import { PathDiagram } from "@/components/about/path-diagram";
import { ContactDetails } from "@/components/contact/contact-details";
import { ArrowLink } from "@/components/ui/arrow-link";
import { AuthorNote } from "@/components/ui/author-note";
import { Page } from "@/components/ui/page";
import { Section } from "@/components/ui/section";
import { TermList } from "@/components/ui/term-list";
import { profile } from "@/content/profile";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Akeem Kabiru studied biochemistry, works as a software engineer, and intends to explore computational chemistry.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <Page>
      <header className="wrap pt-14 md:pt-24">
        <h1 className="text-display">About</h1>
        <div className="mt-10 grid gap-x-8 gap-y-8 md:grid-cols-12">
          <p className="text-title font-medium text-pretty md:col-span-7">{profile.opening}</p>
          <div className="max-w-prose space-y-5 text-muted md:col-span-5">
            {profile.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
        <AuthorNote>
          P1: approve this wording. Add anything else people should know, such as where you’re based,
          employers and dates, or a photograph.
        </AuthorNote>
      </header>

      <Section id="path" title="How it fits together">
        <PathDiagram />
        <div className="mt-8 flex flex-wrap gap-x-8">
          <ArrowLink href="/work">Software engineering</ArrowLink>
          <ArrowLink href="/science">Computational science</ArrowLink>
        </div>
      </Section>

      <Section id="experience" title="Technical experience">
        <TermList items={profile.experience} />
        <p className="mt-4 text-small text-muted">My depth varies between these.</p>
      </Section>

      <Section id="contact" title="Contact">
        <ContactDetails />
      </Section>
    </Page>
  );
}
