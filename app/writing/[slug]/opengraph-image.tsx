import { notFound } from "next/navigation";
import { writing } from "@/lib/content/writing";
import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = "Research and writing by Akeem Kabiru";
export const size = socialImageSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return writing.staticParams();
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = await writing.find(slug);
  if (!entry) notFound();

  return createSocialImage({ title: entry.metadata.title, label: "Research and writing" });
}
