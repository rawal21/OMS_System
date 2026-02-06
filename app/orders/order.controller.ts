import expressAsyncHandler from "express-async-handler";
import { createResponse } from "@/common/helper/respose.helper";
import type { Request, Response } from "express";
import * as orderService from "./order.service";
import createHttpError from "http-errors";

export const createOrder = expressAsyncHandler(async (req: Request, res: Response) => {
  const user = req.user as any;
  // Note: route-level roleAuth ensures only BUYER (and admin) reaches here
  const result = await orderService.createOrder(user.id, req.body);
  res.send(createResponse(result, "Order created successfully"));
});

export const getOrders = expressAsyncHandler(async (req: Request, res: Response) => {
  const user = req.user as any;
  const supplierId = req.query.supplierId ? Number(req.query.supplierId) : undefined;
  const result = await orderService.getOrders(user.id, user.role, supplierId);
  res.send(createResponse(result, "Orders fetched successfully"));
});

export const getOrderById = expressAsyncHandler(async (req: Request, res: Response) => {
  const result = await orderService.getOrderById(Number(req.params.id));
  if (!result) throw createHttpError(404, "Order not found");
  res.send(createResponse(result, "Order fetched successfully"));
});

export const updateOrderStatus = expressAsyncHandler(async (req: Request, res: Response) => {
  const result = await orderService.updateOrderStatus(Number(req.params.id), req.body);
  res.send(createResponse(result, "Order status updated successfully"));
});
