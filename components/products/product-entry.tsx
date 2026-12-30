import Image from "next/image";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ExternalLink } from "@/components/ui/external-link";
import { type Product, productStatusLabel } from "@/lib/content/product";

export function ProductEntry({ product }: { product: Product }) {
  const { name, description, category, status, technology, website, caseStudy, screenshot } = product;

  return (
    <article className="grid gap-x-8 gap-y-6 border-t border-ink py-8 md:grid-cols-12 md:py-10">
      <div className="md:col-span-5">
        <h2 className="text-title">{name}</h2>
        <p className="mt-1 text-small text-muted">
          {category} · {productStatusLabel[status]}
        </p>
        <p className="mt-4 max-w-narrow">{description}</p>
        <p className="mt-4 text-small text-muted">{technology.join(", ")}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6">
          {website && <ExternalLink href={website}>Visit {name}</ExternalLink>}
          {caseStudy && <ArrowLink href={caseStudy}>Read the case study</ArrowLink>}
        </div>
      </div>
      {screenshot && (
        <Image
          {...screenshot}
          alt={screenshot.alt}
          sizes="(min-width: 52rem) 55vw, 100vw"
          className="h-auto w-full rounded-small border border-rule md:col-span-7"
        />
      )}
    </article>
  );
}
