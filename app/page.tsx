import { ContactDetails } from "@/components/contact/contact-details";
import { Hero } from "@/components/home/hero";
import { ProfileSummary } from "@/components/home/profile-summary";
import { SciencePreview } from "@/components/home/science-preview";
import { SelectedWork } from "@/components/home/selected-work";
import { JsonLd } from "@/components/ui/json-ld";
import { Page } from "@/components/ui/page";
import { personJsonLd } from "@/lib/seo";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <Page>
      <JsonLd data={personJsonLd()} />
      <Hero />
      <SelectedWork />
      <SciencePreview />
      <ProfileSummary />
      <section
        aria-labelledby="contact"
        className="wrap grid gap-x-8 gap-y-6 pt-section md:grid-cols-12"
      >
        <h2 id="contact" className="text-small font-semibold md:col-span-3 md:pt-3">
          Get in touch
        </h2>
        <div className="md:col-span-9">
          <ContactDetails />
        </div>
      </section>
    </Page>
  );
}
