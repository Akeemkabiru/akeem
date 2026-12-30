import { site } from "@/content/site";
import { createSocialImage, socialImageSize } from "@/lib/social-image";

export const alt = `${site.name}: ${site.identity.join(", ")}`;
export const size = socialImageSize;
export const contentType = "image/png";

export default function Image() {
  return createSocialImage({
    title: "Building software products today. Exploring molecular discovery tomorrow.",
    label: "Software engineer and product builder",
  });
}
