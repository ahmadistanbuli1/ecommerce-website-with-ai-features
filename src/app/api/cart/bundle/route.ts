import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { getCurrentUser } from '@/lib/getCurrentUser';
import { HttpError } from '@/lib/HttpError';
import { handleError } from '@/lib/handleError';

export async function POST(req: Request) {
  try {
    const user = await getCurrentUser();

    const { planId, approvedItemIds } = await req.json();

    if (
      !planId ||
      !Array.isArray(approvedItemIds) ||
      approvedItemIds.length === 0
    )
      throw new HttpError(400, 'Invalid data provided');

    const plan = await prisma.budgetPlan.findFirst({
      where: { id: planId, userId: user.id },
    });
    if (!plan) throw new HttpError(404, 'Plan not found');

    if (plan.status !== 'DRAFT')
      throw new HttpError(409, 'Plan already applied');

    const budgetItems = await prisma.budgetItem.findMany({
      where: {
        id: { in: approvedItemIds },
        budgetPlanId: planId,
        product: { isActive: true },
      },
    });
    if (budgetItems.length === 0)
      throw new HttpError(404, 'No valid items found');

    await prisma.$transaction(async (tx) => {
      const cart = await tx.cart.upsert({
        where: { userId: user.id },
        update: {},
        create: { userId: user.id },
      });

      await tx.budgetPlan.update({
        where: { id: planId },
        data: { status: 'APPLIED_TO_CART' },
      });

      const upsertPromises = budgetItems.map((item) =>
        tx.cartItem.upsert({
          where: {
            cartId_productId: { cartId: cart.id, productId: item.productId },
          },
          update: { quantity: { increment: item.quantity } },
          create: {
            cartId: cart.id,
            productId: item.productId,
            quantity: item.quantity,
          },
        }),
      );

      await Promise.all(upsertPromises);
    });

    return NextResponse.json(
      { message: 'Successfully added bundle to cart' },
      { status: 200 },
    );
  } catch (error) {
    return handleError(error, '[CART_BUNDLE_ERROR]');
  }
}
