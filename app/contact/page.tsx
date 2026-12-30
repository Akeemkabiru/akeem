import { ContactDetails } from "@/components/contact/contact-details";
import { Page } from "@/components/ui/page";
import { PageHeader } from "@/components/ui/page-header";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Contact Akeem Kabiru by email, LinkedIn or GitHub.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <Page>
      <PageHeader title="Contact">
        <p>
          I’m open to professional conversations about software engineering, product development and
          computational science.
        </p>
      </PageHeader>
      <div className="wrap">
        <ContactDetails />
      </div>
    </Page>
  );
}
