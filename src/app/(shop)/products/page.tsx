// src/app/products/page.tsx
import type { Metadata } from "next";
import ProductsCatalog from "@/components/products/ProductsCatalog";

export const metadata: Metadata = {
  title: "All Products | AI Budget Planner",
  description:
    "Explore our complete catalog of workspace, electronics, and nutrition items.",
};

export default function ProductsPage() {
  return <ProductsCatalog />;
}
