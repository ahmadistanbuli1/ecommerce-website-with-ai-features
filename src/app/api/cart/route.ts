import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/getCurrentUser";
import { handleError } from "@/lib/handleError";
import { HttpError } from "@/lib/HttpError";

export async function GET() {
  try {
    const user = await getCurrentUser();

    const cart = await prisma.cart.findUnique({
      where: {
        userId: user.id,
      },
      include: {
        items: {
          include: {
            product: {
              select: { id: true, name: true, price: true, imageUrl: true },
            },
          },
        },
      },
    });

    if (!cart)
      return NextResponse.json({ cart: { items: [] } }, { status: 200 });

    return NextResponse.json({ cart }, { status: 200 });
  } catch (error) {
    return handleError(error, "[GET_CART_ERROR]");
  }
}

export async function DELETE() {
  try {
    const user = await getCurrentUser();

    if (!user.cart) throw new HttpError(404, "Cart not found");

    const result = await prisma.cartItem.deleteMany({
      where: {
        cartId: user.cart.id,
      },
    });

    if (result.count === 0) {
      return NextResponse.json(
        { message: "Cart is already empty" },
        { status: 200 },
      );
    }

    return NextResponse.json({ message: "Cart cleared" }, { status: 200 });
  } catch (error) {
    return handleError(error, "[CLEAR_CART_ERROR]");
  }
}
