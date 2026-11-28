import { prisma } from "@/lib/prisma";
import type { ProductDTO, NutritionalInfo } from "@/interfaces";

export async function getActiveProducts(): Promise<ProductDTO[]> {

  const rawProducts = await prisma.product.findMany({
    where: { isActive: true },
    orderBy: { createdAt: "desc" },
  });

  return rawProducts.map((item) => ({
    id: item.id,
    name: item.name,
    shortDescription: item.shortDescription,
    description: item.description,
    category: item.category,
    tags: item.tags,
    nutritionalInfo: (item.nutritionalInfo as NutritionalInfo) ?? null,
    price: item.price,
    stock: item.stock,
    imageUrl: item.imageUrl,
    isActive: item.isActive,
  }));
}
