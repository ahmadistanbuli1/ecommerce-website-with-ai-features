import { NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { getCurrentUserBasic } from '@/lib/getCurrentUser';
import { HttpError } from '@/lib/HttpError';
import { handleError } from '@/lib/handleError';

export async function POST(req: Request) {
  try {
    const user = await getCurrentUserBasic();

    const body = await req.json();
    const productId =
      typeof body?.productId === 'string' ? body.productId.trim() : '';

    if (!productId) {
      throw new HttpError(400, 'Valid productId is required');
    }

    const deleted = await prisma.wishlistItem.deleteMany({
      where: {
        userId: user.id,
        productId: productId,
      },
    });

    if (deleted.count > 0) {
      return NextResponse.json(
        {
          wishlisted: false,
          message: 'Removed from wishlist',
        },
        { status: 200 },
      );
    }

    const product = await prisma.product.findUnique({
      where: { id: productId },
      select: { id: true, isActive: true },
    });

    if (!product || !product.isActive) {
      throw new HttpError(404, 'Product is no longer available');
    }

    try {
      await prisma.wishlistItem.create({
        data: {
          userId: user.id,
          productId: product.id,
        },
      });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2002'
      ) {
        return NextResponse.json(
          {
            wishlisted: true,
            message: 'Added to wishlist',
          },
          { status: 200 },
        );
      }
      throw err;
    }

    return NextResponse.json(
      {
        wishlisted: true,
        message: 'Added to wishlist',
      },
      { status: 201 },
    );
  } catch (error) {
    return handleError(error, 'TOGGLE_WISHLIST_ERROR');
  }
}
