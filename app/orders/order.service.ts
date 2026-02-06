import { prisma } from "@/common/primsa/prisma";
import { CreateOrderDTO, UpdateOrderStatusDTO } from "./order.dto";
import createHttpError from "http-errors";
import { OrderStatus, Role } from "@prisma/client";
import { convertQuantity } from "@/common/helper/unit.helper";

export const createOrder = async (buyerId: number, data: CreateOrderDTO) => {
  return await prisma.$transaction(async (tx) => {
    // 1. Create the Order
    const order = await tx.order.create({
      data: {
        buyerId,
        status: OrderStatus.PENDING,
      },
    });

    // 2. Process each item (Validation only)
    for (const item of data.items) {
      const product = await tx.product.findUnique({
        where: { id: item.productId },
        include: { inventory: true },
      });

      if (!product || !product.inventory) {
        throw createHttpError(404, `Product ID: ${item.productId} not found`);
      }

      // Convert buy quantity to product's base unit
      const buyQtyInBaseUnit = convertQuantity(item.quantity, item.unit, product.baseUnit);

      if (product.inventory.stock < buyQtyInBaseUnit) {
        throw createHttpError(400, `Insufficient stock for ${product.name}. Available: ${product.inventory.stock} ${product.baseUnit}`);
      }

      // Create OrderItem (Stock deduction happens on APPROVAL)
      await tx.orderItem.create({
        data: {
          orderId: order.id,
          productId: item.productId,
          quantity: item.quantity,
          unit: item.unit,
        },
      });
    }

    // 3. Log initial history
    await tx.orderStatusHistory.create({
      data: {
        orderId: order.id,
        status: OrderStatus.PENDING,
      },
    });

    return await tx.order.findUnique({
      where: { id: order.id },
      include: { items: true, history: true },
    });
  });
};

export const getOrders = async (userId: number, role: Role, supplierId?: number) => {
  const where: any = {};
  if (role === Role.BUYER) {
    where.buyerId = userId;
  }

  if (supplierId || role === Role.SUPPLIER) {
    const targetSupplier = supplierId || userId;
    where.items = {
      some: {
        product: {
          supplierId: targetSupplier,
        },
      },
    };
  }
  // Suppliers and Admins can see all orders for now (as per generic schema)
  // In a real app, suppliers might only see items related to their products.

  return await prisma.order.findMany({
    where,
    include: {
      items: {
        include: { product: true },
      },
      buyer: {
        select: { id: true, name: true, email: true },
      },
      history: true,
    },
    orderBy: { createdAt: "desc" },
  });
};

export const getOrderById = async (id: number) => {
  return await prisma.order.findUnique({
    where: { id },
    include: {
      items: {
        include: { product: true },
      },
      buyer: {
        select: { id: true, name: true, email: true },
      },
      history: true,
    },
  });
};

export const updateOrderStatus = async (id: number, data: UpdateOrderStatusDTO) => {
  return await prisma.$transaction(async (tx) => {
    const currentOrder = await tx.order.findUnique({
      where: { id },
      include: { items: { include: { product: true } } },
    });

    if (!currentOrder) throw createHttpError(44, "Order not found");

    // Cascading Operation: Deduct stock on Approval
    if (data.status === OrderStatus.APPROVED && currentOrder.status === OrderStatus.PENDING) {
      for (const item of currentOrder.items) {
        const buyQtyInBaseUnit = convertQuantity(item.quantity, item.unit, item.product.baseUnit);

        await tx.inventory.update({
          where: { productId: item.productId },
          data: { stock: { decrement: buyQtyInBaseUnit } },
        });
      }
    }

    const order = await tx.order.update({
      where: { id },
      data: { status: data.status },
    });

    await tx.orderStatusHistory.create({
      data: {
        orderId: id,
        status: data.status,
      },
    });

    return order;
  });
};
