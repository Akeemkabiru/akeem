import { ProductEntry } from "@/components/products/product-entry";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Page } from "@/components/ui/page";
import { PageHeader } from "@/components/ui/page-header";
import { products } from "@/content/products";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Products",
  description: "A home for the products Akeem Kabiru plans to build independently.",
  path: "/products",
});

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
          <div className="border-t border-ink pt-8">
            <p className="max-w-prose text-subtitle font-medium">
              No products are listed yet.
            </p>
            <div className="mt-6">
              <ArrowLink href="/work">Software engineering</ArrowLink>
            </div>
          </div>
        )}
      </div>
    </Page>
  );
}
