import { z } from "zod";

/** An image in `public/`. Dimensions are required so pages never shift as it loads. */
export const imageSchema = z.object({
  src: z.string().startsWith("/"),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
});

export type ContentImage = z.output<typeof imageSchema>;
