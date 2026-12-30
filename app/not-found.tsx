import { ArrowLink } from "@/components/ui/arrow-link";
import { Page } from "@/components/ui/page";
import { PageHeader } from "@/components/ui/page-header";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <Page>
      <PageHeader title="There’s nothing at this address">
        <p>The page may have moved, or the link may have a typo in it.</p>
        <div className="mt-4 flex flex-col items-start text-body text-ink">
          <ArrowLink href="/">Go to the homepage</ArrowLink>
          <ArrowLink href="/work">Browse the work</ArrowLink>
        </div>
      </PageHeader>
    </Page>
  );
}
