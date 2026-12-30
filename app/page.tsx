import { ContactDetails } from "@/components/contact/contact-details";
import { Hero } from "@/components/home/hero";
import { ProfileSummary } from "@/components/home/profile-summary";
import { SciencePreview } from "@/components/home/science-preview";
import { SelectedWork } from "@/components/home/selected-work";
import { JsonLd } from "@/components/ui/json-ld";
import { Page } from "@/components/ui/page";
import { Section } from "@/components/ui/section";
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
      <Section id="contact" title="Get in touch">
        <ContactDetails />
      </Section>
    </Page>
  );
}
