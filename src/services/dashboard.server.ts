import { connection } from "next/server";
import { prisma } from "@/lib/prisma";

export type DashboardUserRow = {
  id: string;
  name: string | null;
  email: string;
  role: "ADMIN" | "CUSTOMER";
  imageUrl: string | null;
  createdAt: string;
  ordersCount: number;
};

export type DashboardProductRow = {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  isActive: boolean;
  imageUrl: string;
  createdAt: string;
};

export type DashboardStats = {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
  productsByCategory: { category: string; count: number }[];
  usersByRole: { role: "ADMIN" | "CUSTOMER"; count: number }[];
  monthlyOrders: { month: string; orders: number; revenue: number }[];
};

const ARABIC_MONTHS = [
  "يناير",
  "فبراير",
  "مارس",
  "أبريل",
  "مايو",
  "يونيو",
  "يوليو",
  "أغسطس",
  "سبتمبر",
  "أكتوبر",
  "نوفمبر",
  "ديسمبر",
];

function monthKey(date: Date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`;
}

function lastSixMonthBuckets() {
  const now = new Date();
  return Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1);
    return {
      key: monthKey(date),
      month: ARABIC_MONTHS[date.getMonth()],
      orders: 0,
      revenue: 0,
    };
  });
}

export async function getDashboardStats(): Promise<DashboardStats> {
  await connection();

  const sixMonthsAgo = new Date();
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 5);
  sixMonthsAgo.setDate(1);
  sixMonthsAgo.setHours(0, 0, 0, 0);

  const [
    totalUsers,
    totalProducts,
    totalOrders,
    revenueAggregate,
    productsByCategory,
    usersByRole,
    recentOrders,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.product.count(),
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { totalAmount: true } }),
    prisma.product.groupBy({
      by: ["category"],
      _count: { _all: true },
    }),
    prisma.user.groupBy({
      by: ["role"],
      _count: { _all: true },
    }),
    prisma.order.findMany({
      where: { createdAt: { gte: sixMonthsAgo } },
      select: { createdAt: true, totalAmount: true },
    }),
  ]);

  const buckets = lastSixMonthBuckets();
  const bucketMap = new Map(buckets.map((bucket) => [bucket.key, bucket]));

  for (const order of recentOrders) {
    const bucket = bucketMap.get(monthKey(order.createdAt));
    if (!bucket) continue;
    bucket.orders += 1;
    bucket.revenue += order.totalAmount;
  }

  return {
    totalUsers,
    totalProducts,
    totalOrders,
    totalRevenue: revenueAggregate._sum.totalAmount ?? 0,
    productsByCategory: productsByCategory.map((item) => ({
      category: item.category,
      count: item._count._all,
    })),
    usersByRole: usersByRole.map((item) => ({
      role: item.role,
      count: item._count._all,
    })),
    monthlyOrders: buckets.map(({ month, orders, revenue }) => ({
      month,
      orders,
      revenue,
    })),
  };
}

export async function getDashboardUsers(): Promise<DashboardUserRow[]> {
  await connection();

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      imageUrl: true,
      createdAt: true,
      _count: { select: { orders: true } },
    },
  });

  return users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    imageUrl: user.imageUrl,
    createdAt: user.createdAt.toISOString(),
    ordersCount: user._count.orders,
  }));
}

export async function getDashboardProducts(): Promise<DashboardProductRow[]> {
  await connection();

  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      name: true,
      category: true,
      price: true,
      stock: true,
      isActive: true,
      imageUrl: true,
      createdAt: true,
    },
  });

  return products.map((product) => ({
    ...product,
    createdAt: product.createdAt.toISOString(),
  }));
}
