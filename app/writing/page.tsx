import { Page } from "@/components/ui/page";
import { PageHeader } from "@/components/ui/page-header";
import { TermList } from "@/components/ui/term-list";
import { ArticleList } from "@/components/writing/article-list";
import { writing } from "@/lib/content/writing";
import { hasContent } from "@/lib/navigation";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return pageMetadata({
    title: "Research and writing",
    description: "Notes on engineering, products and computational science by Akeem Kabiru.",
    path: "/writing",
    indexed: await hasContent("/writing"),
  });
}

const PLANNED_TOPICS = [
  { term: "Engineering", detail: "How something was built, and what it took to get right." },
  { term: "Products", detail: "Decisions about what to build, and what to leave out." },
  {
    term: "Computational science",
    detail: "Explanations and notes, labelled so they’re never mistaken for original research.",
  },
];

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
          <>
            <p className="mb-10 max-w-prose text-subtitle font-medium">
              Nothing is published yet. This is what it’s for:
            </p>
            <TermList items={PLANNED_TOPICS} />
          </>
        )}
      </div>
    </Page>
  );
}
