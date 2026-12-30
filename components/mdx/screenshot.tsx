import Image from "next/image";
import type { ContentImage } from "@/lib/content/image";
import { Figure } from "./figure";

interface ScreenshotProps extends ContentImage {
  caption: string;
}

export function Screenshot({ caption, ...image }: ScreenshotProps) {
  return (
    <Figure caption={caption}>
      <Image
        {...image}
        alt={image.alt}
        sizes="(min-width: 68rem) 60rem, 100vw"
        className="h-auto w-full rounded-small border border-rule"
      />
    </Figure>
  );
}
