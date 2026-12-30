import { ContactDetails } from "@/components/contact/contact-details";
import { AuthorNote } from "@/components/ui/author-note";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Page } from "@/components/ui/page";
import { profile } from "@/content/profile";
import { science } from "@/content/science";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Akeem Kabiru’s background in software engineering and product development, and an intended direction in computational science.",
  path: "/about",
});

export default function AboutPage() {
  const [opening, ...background] = profile.biography;

  return (
    <Page>
      <header className="wrap grid gap-x-8 gap-y-8 pt-14 md:grid-cols-12 md:pt-24">
        <h1 className="text-small font-semibold md:col-span-3 md:pt-2">About</h1>
        <div className="md:col-span-9">
          <p className="max-w-[24em] text-title font-medium text-pretty">{opening}</p>
          <div className="mt-8 max-w-prose space-y-5">
            {background.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <AuthorNote>
            Add anything you’d like people to know: where you’re based, employers and dates, and a
            photograph.
          </AuthorNote>
        </div>
      </header>

      <section
        aria-labelledby="experience"
        className="wrap grid gap-x-8 gap-y-6 pt-section md:grid-cols-12"
      >
        <h2 id="experience" className="text-title md:col-span-3">
          Technical experience
        </h2>
        <dl className="border-t border-ink md:col-span-9">
          {profile.experience.map(({ area, detail }) => (
            <div
              key={area}
              className="grid gap-x-8 gap-y-1 border-b border-rule py-4 sm:grid-cols-[2fr_3fr]"
            >
              <dt className="font-semibold">{area}</dt>
              <dd className="text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
        <p className="text-small text-muted md:col-span-9 md:col-start-4">
          My depth varies between these.
        </p>
      </section>

      <section
        aria-labelledby="education"
        className="wrap grid gap-x-8 gap-y-6 pt-section md:grid-cols-12"
      >
        <h2 id="education" className="text-title md:col-span-3">
          Education
        </h2>
        <dl className="border-t border-ink md:col-span-9">
          {profile.education.map(({ qualification, detail }) => (
            <div
              key={qualification}
              className="grid gap-x-8 gap-y-1 border-b border-rule py-4 sm:grid-cols-[2fr_3fr]"
            >
              <dt className="font-semibold">{qualification}</dt>
              <dd className="text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="wrap grid gap-x-8 gap-y-section pt-section md:grid-cols-2">
        <section aria-labelledby="interests">
          <h2 id="interests" className="text-title">
            What I like working on
          </h2>
          <ul className="mt-6 max-w-narrow space-y-4">
            {profile.interests.map((interest) => (
              <li key={interest}>{interest}</li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="science-interests" data-voice="science">
          <h2 id="science-interests" className="text-title">
            What I plan to explore
          </h2>
          <ul className="mt-6 space-y-1 font-serif text-lead">
            {science.interests.map(({ name }) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
          <div className="mt-4">
            <ArrowLink href="/science">Computational science</ArrowLink>
          </div>
        </section>
      </div>

      <section
        aria-labelledby="focus"
        className="wrap grid gap-x-8 gap-y-6 pt-section md:grid-cols-12"
      >
        <h2 id="focus" className="text-title md:col-span-3">
          Direction
        </h2>
        <dl className="grid gap-x-8 gap-y-8 md:col-span-9 md:grid-cols-3">
          {profile.focus.map(({ period, detail }) => (
            <div key={period} className="border-t border-ink pt-4">
              <dt className="font-semibold">{period}</dt>
              <dd className="mt-2 max-w-narrow text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        aria-labelledby="contact"
        className="wrap grid gap-x-8 gap-y-6 pt-section md:grid-cols-12"
      >
        <h2 id="contact" className="text-title md:col-span-3">
          Contact
        </h2>
        <div className="md:col-span-9">
          <ContactDetails />
        </div>
      </section>
    </Page>
  );
}
