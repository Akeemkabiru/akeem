import { Page } from "@/components/ui/page";
import { PageHeader } from "@/components/ui/page-header";
import { ArticleList } from "@/components/writing/article-list";
import { writing } from "@/lib/content/writing";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Research and writing",
  description: "Notes on engineering, products and computational science by Akeem Kabiru.",
  path: "/writing",
});

export default async function WritingPage() {
  const articles = await writing.all();

  return (
    <Page>
      <PageHeader title="Research and writing">
        <p>Notes on how things are built and how things behave, written to be useful to someone else.</p>
      </PageHeader>
      <div className="wrap">
        {articles.length > 0 ? (
          <ArticleList articles={articles} />
        ) : (
          <p className="text-muted">Nothing published yet.</p>
        )}
      </div>
    </Page>
  );
}
