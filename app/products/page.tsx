import { ProductEntry } from "@/components/products/product-entry";
import { Page } from "@/components/ui/page";
import { PageHeader } from "@/components/ui/page-header";
import { TermList } from "@/components/ui/term-list";
import { products } from "@/content/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Products",
  description: "A home for the products Akeem Kabiru plans to build independently.",
  path: "/products",
  indexed: products.length > 0,
});

const ENTRY_CONTENTS = [
  { term: "What it’s for", detail: "The problem, and who has it." },
  { term: "Where it stands", detail: "In development, in beta, live or retired." },
  { term: "How it’s built", detail: "The technology, with a case study if there’s enough to say." },
  { term: "Where to try it", detail: "A link, once there’s something to use." },
];

export default function ProductsPage() {
  return (
    <Page>
      <PageHeader title="Products">
        <p>A home for the products I plan to build independently.</p>
      </PageHeader>
      <div className="wrap">
        {products.length > 0 ? (
          products.map((product) => <ProductEntry key={product.name} product={product} />)
        ) : (
          <>
            <p className="mb-10 max-w-prose text-subtitle font-medium">
              There’s nothing to list yet. When there is, each product will say:
            </p>
            <TermList items={ENTRY_CONTENTS} />
          </>
        )}
      </div>
    </Page>
  );
}
