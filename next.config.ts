import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

// Turbopack needs plugins by name, because functions can't cross into its loaders.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm", "remark-math"],
    rehypePlugins: [
      "rehype-slug",
      // MathML is rendered by the browser itself, so no maths CSS or fonts are shipped.
      ["rehype-katex", { output: "mathml" }],
      [
        "@shikijs/rehype",
        {
          themes: { light: "github-light-default", dark: "github-dark-default" },
          defaultColor: "light-dark()",
        },
      ],
    ],
  },
});

export default withMDX(nextConfig);
