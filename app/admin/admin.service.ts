import { prisma } from "@/common/primsa/prisma";
import { OrderStatus } from "@prisma/client";

export const getAnalytics = async () => {
  // Count by status
  const statusCounts = await prisma.order.groupBy({
    by: ["status"],
    _count: {
      id: true,
    },
  });

  // Revenue per supplier
  // Note: This requires joining Product and OrderItem
  const orders = await prisma.order.findMany({
    where: { status: OrderStatus.FULFILLED },
    include: {
      items: {
        include: {
          product: true,
        },
      },
    },
  });

  const revenuePerSupplier: Record<number, number> = {};

  orders.forEach((order) => {
    order.items.forEach((item) => {
      const supplierId = item.product.supplierId;
      const amount = item.quantity * item.product.price;
      revenuePerSupplier[supplierId] = (revenuePerSupplier[supplierId] || 0) + amount;
    });
  });

  return {
    statusCounts,
    revenuePerSupplier,
  };
};
