import { auth } from '@clerk/nextjs/server';
import { prisma } from './prisma';
import { HttpError } from './HttpError';

export const getCurrentUserBasic = async () => {
  const { userId: clerkId } = await auth();

  if (!clerkId) throw new HttpError(401, 'Unauthorized');

  const user = await prisma.user.findUnique({
    where: { clerkId },
    select: { id: true, clerkId: true, role: true },
  });

  if (!user) throw new HttpError(404, 'User not found');

  return user;
};

export const getCurrentUser = async () => {
  const { userId: clerkId } = await auth();

  if (!clerkId) throw new HttpError(401, 'Unauthorized');

  const user = await prisma.user.findUnique({
    where: {
      clerkId: clerkId,
    },
    include: {
      cart: {
        include: {
          items: {
            include: {
              product: true,
            },
          },
        },
      },
    },
  });

  if (!user) throw new HttpError(404, 'User not found');

  return user;
};
