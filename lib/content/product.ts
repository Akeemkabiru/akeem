export type ProductStatus = "in-development" | "beta" | "live" | "retired";

export interface Product {
  name: string;
  description: string;
  category: string;
  status: ProductStatus;
  technology: readonly string[];
  website?: string;
  /** Path to a write-up, usually a case study under /work. */
  caseStudy?: `/${string}`;
  screenshot?: { src: string; alt: string; width: number; height: number };
}

export const productStatusLabel: Record<ProductStatus, string> = {
  "in-development": "In development",
  beta: "Beta",
  live: "Live",
  retired: "Retired",
};
