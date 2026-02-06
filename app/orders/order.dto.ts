import { Unit, OrderStatus } from "@prisma/client";

export interface OrderItemDTO {
  productId: number;
  quantity: number;
  unit: Unit;
}

export interface CreateOrderDTO {
  items: OrderItemDTO[];
}

export interface UpdateOrderStatusDTO {
  status: OrderStatus;
}
