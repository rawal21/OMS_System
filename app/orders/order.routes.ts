import { Router } from "express";
import * as orderController from "./order.controller";
import { authenticateJwt } from "@/common/middlewares/auth.middleware";
import { roleAuth } from "@/common/middlewares/roleAuth.middleware";
import * as orderValidation from "./order.validation";
import { catchError } from "@/common/middlewares/catch-error";

const router = Router();

router.use(authenticateJwt as any);

router.post(
  "/",
  roleAuth(["BUYER"]),
  orderValidation.createOrder,
  catchError,
  orderController.createOrder
);

router.get("/", orderController.getOrders);
router.get("/:id", orderController.getOrderById);

router.put(
  "/:id/status",
  roleAuth(["SUPPLIER", "ADMIN"]),
  orderValidation.updateStatus,
  catchError,
  orderController.updateOrderStatus
);

export default router;
