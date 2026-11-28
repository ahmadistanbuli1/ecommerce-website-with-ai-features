import { NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { prisma } from '@/lib/prisma';
import { handleError } from '@/lib/handleError';

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const include = {
      cart: { include: { items: { select: { quantity: true } } } },
      wishlistItems: {
        where: { product: { isActive: true } },
        select: { productId: true },
      },
    };

    let dbUser = await prisma.user.findUnique({
      where: { clerkId: userId },
      include,
    });

    if (!dbUser) {
      const clerkUser = await currentUser();
      const email = clerkUser?.emailAddresses.find(
        (e) => e.id === clerkUser.primaryEmailAddressId,
      )?.emailAddress;

      if (!clerkUser || !email) {
        return NextResponse.json({ error: 'Email missing' }, { status: 400 });
      }

      dbUser = await prisma.user.create({
        data: {
          clerkId: clerkUser.id,
          email,
          name:
            [clerkUser.firstName, clerkUser.lastName]
              .filter(Boolean)
              .join(' ') || 'User',
          imageUrl: clerkUser.imageUrl,
        },
        include,
      });
    }

    const cartItemsCount =
      dbUser.cart?.items.reduce((sum, item) => sum + item.quantity, 0) ?? 0;

    const wishlistProductIds = dbUser.wishlistItems.map(
      (item) => item.productId,
    );
    const wishlistItemsCount = wishlistProductIds.length;

    return NextResponse.json({
      user: {
        id: dbUser.id,
        email: dbUser.email,
        name: dbUser.name,
        imageUrl: dbUser.imageUrl,
        role: dbUser.role,
        cartItemsCount,
        wishlistItemsCount,
        wishlistProductIds,
      },
    });
  } catch (error) {
    return handleError(error, 'AUTH_SYNC_ERROR');
  }
}
