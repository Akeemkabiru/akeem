import type { MetadataRoute } from "next";
import { experiments } from "@/lib/content/experiments";
import { work } from "@/lib/content/work";
import { writing } from "@/lib/content/writing";
import { getNavigation } from "@/lib/navigation";
import { absoluteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [navigation, projects, trials, articles] = await Promise.all([
    getNavigation(),
    work.all(),
    experiments.all(),
    writing.all(),
  ]);

  return [
    { url: absoluteUrl("/") },
    ...navigation.map(({ href }) => ({ url: absoluteUrl(href) })),
    ...projects.map(({ slug }) => ({ url: absoluteUrl(`/work/${slug}`) })),
    ...trials.map(({ slug }) => ({ url: absoluteUrl(`/science/experiments/${slug}`) })),
    ...articles.map(({ slug, metadata }) => ({
      url: absoluteUrl(`/writing/${slug}`),
      lastModified: metadata.updated ?? metadata.published,
    })),
  ];
}
