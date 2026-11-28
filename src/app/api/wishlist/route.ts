import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUserBasic } from "@/lib/getCurrentUser";
import { handleError } from "@/lib/handleError";

export async function GET() {
  try {
    const user = await getCurrentUserBasic();

    const items = await prisma.wishlistItem.findMany({
      where: {
        userId: user.id,
        product: { isActive: true },
      },
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        productId: true,
        createdAt: true,
        product: {
          select: {
            id: true,
            name: true,
            shortDescription: true,
            category: true,
            price: true,
            stock: true,
            imageUrl: true,
            isActive: true,
          },
        },
      },
    });

    return NextResponse.json({ items }, { status: 200 });
  } catch (error) {
    return handleError(error, "GET_WISHLIST_ERROR");
  }
}