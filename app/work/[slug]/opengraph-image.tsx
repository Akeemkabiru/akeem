import { notFound } from "next/navigation";
import { work } from "@/lib/content/work";
import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = "Case study by Akeem Kabiru";
export const size = socialImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return work.staticParams();
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = await work.find(slug);
  if (!entry) notFound();

  return createSocialImage({ title: entry.metadata.title, label: "Case study" });
}
