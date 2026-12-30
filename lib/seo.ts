import type { Metadata } from "next";
import { site, socialLinks } from "@/content/site";
import type { ArticleEntry } from "@/lib/content/writing";

/** Set NEXT_PUBLIC_SITE_URL once there is a domain; Vercel supplies its own until then. */
function resolveSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();

export function absoluteUrl(path: string): string {
  return new URL(path, siteUrl).toString();
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: `/${string}`;
  article?: { published?: string; updated?: string };
  /** False keeps a page out of search results, for sections that are still empty. */
  indexed?: boolean;
}

export function pageMetadata({
  title,
  description,
  path,
  article,
  indexed = true,
}: PageMetadataOptions): Metadata {
  const shared = { title, description, url: path, siteName: site.name, locale: "en_GB" };
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: indexed ? undefined : { index: false, follow: true },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.published,
          modifiedTime: article.updated,
          authors: [site.name],
        }
      : // Setting openGraph here drops the image inherited from the root, so name it again.
        { ...shared, type: "website", images: "/opengraph-image" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: siteUrl,
    email: `mailto:${site.email}`,
    jobTitle: "Software Engineer",
    description: site.description,
    sameAs: socialLinks.map((link) => link.href),
  };
}

export function articleJsonLd({ slug, metadata }: ArticleEntry) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: metadata.title,
    description: metadata.description,
    datePublished: metadata.published,
    dateModified: metadata.updated ?? metadata.published,
    url: absoluteUrl(`/writing/${slug}`),
    author: { "@type": "Person", name: site.name, url: siteUrl },
  };
}
