"use client";

import { Page } from "@/components/ui/page";
import { PageHeader } from "@/components/ui/page-header";
import { site } from "@/content/site";

export default function ErrorPage({ retry }: { error: Error; retry: () => void }) {
  return (
    <Page>
      <PageHeader title="This page didn’t load">
        <p>
          Something went wrong while showing it. Trying again often works. If it doesn’t, please{" "}
          <a href={`mailto:${site.email}`} className="link text-ink">
            tell me about it
          </a>
          .
        </p>
        <button type="button" onClick={retry} className="link mt-4 py-2 text-body font-medium text-ink">
          Try again
        </button>
      </PageHeader>
    </Page>
  );
}
