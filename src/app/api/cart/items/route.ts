import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/getCurrentUser";
import { HttpError } from "@/lib/HttpError";
import { handleError } from "@/lib/handleError";

export async function POST(req: Request) {
  try {
    //! Make sure the user is logged in
    const user = await getCurrentUser();

    //* Data extraction from the request
    const body = await req.json();
    const { productId, quantity } = body;

    // Verifying the accuracy of the data received
    if (
      !productId ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 99
    )
      throw new HttpError(400, "Invalid product or quantity");

    //* Retrieve the product from the database "zero trust".
    // We only brought what we needed from the product.
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { id: true, isActive: true, stock: true },
    });

    if (!product || !product.isActive || product.stock < 1)
      throw new HttpError(404, "Product is no longer available");

    //* Calculating the cumulative quantity.
    // Check if the product is already in the user's cart.
    const existingCartItem = user.cart?.items.find(
      (item) => item.productId === productId,
    );

    const currentQtyInCart = existingCartItem ? existingCartItem.quantity : 0;

    // Quantity the user wants = What's in the cart + What they're ordering now.
    const totalRequestedQty = currentQtyInCart + quantity;

    // Check the quantity to see if it exceeds the stock level.
    if (totalRequestedQty > product.stock)
      throw new HttpError(
        422,
        "Stock limit exceeded. You already have ${currentQtyInCart} in cart. Only ${product.stock} available in stock.",
      );
    // 422 Unprocessable Entity

    // Add or update your cart via $transaction
    await prisma.$transaction(async (tx) => {
      let cartId = user?.cart?.id;

      if (!cartId) {
        const newCart = await tx.cart.create({ data: { userId: user.id } });
        cartId = newCart.id;
      }

      // Add or increase.
      await tx.cartItem.upsert({
        where: {
          cartId_productId: {
            cartId: cartId,
            productId: productId,
          },
        },
        // Increase the previous quantity by the new quantity
        update: {
          quantity: { increment: quantity },
        },
        create: {
          cartId: cartId,
          productId: productId,
          quantity: quantity,
        },
      });
    });

    return NextResponse.json(
      { message: "Added to cart successfully" },
      { status: 201 },
    );
  } catch (error) {
    return handleError(error, "[ADD_TO_CART_ITEM_ERROR]");
  }
}

export async function PUT(req: Request) {
  try {
    const user = await getCurrentUser();

    const { productId, quantity } = await req.json();

    if (
      !productId ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 99
    )
      return new HttpError(400, "Invalid data");

    if (!user.cart) return new HttpError(404, "Cart not found");

    //! Check the inventory before updating "Zero Trust".
    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { stock: true, isActive: true },
    });

    if (!product || !product.isActive)
      return new HttpError(404, "Product unavailable");

    if (quantity > product.stock) {
      return new HttpError(
        422,
        "Stock exceeded. Only ${product.stock} items available.",
      );
    }

    const result = await prisma.cartItem.updateMany({
      where: { cartId: user.cart.id, productId: productId },
      data: { quantity: quantity },
    });

    if (result.count === 0) return new HttpError(404, "Item not in cart");

    return NextResponse.json({ message: "Quantity updated" }, { status: 200 });
  } catch (error) {
    return handleError(error, "[UPDATE_CART_ITEM_ERROR]");
  }
}

export async function DELETE(req: Request) {
  try {
    const user = await getCurrentUser();

    // In DELETE requests, it is technically better to send the ID via the URL Query (example: ?productId=123).
    const { searchParams } = new URL(req.url);
    const productId = searchParams.get("productId");

    if (!productId) return new HttpError(404, "Product ID required");

    if (!user || !user.cart) return new HttpError(404, "Cart not found");

    const result = await prisma.cartItem.deleteMany({
      where: { cartId: user.cart.id, productId: productId },
    });

    if (result.count === 0) return new HttpError(404, "Item not in cart");

    return NextResponse.json({ message: "Item removed" }, { status: 200 });
  } catch (error) {
    return handleError(error, "[DELETE_CART_ITEM_ERROR]");
  }
}
