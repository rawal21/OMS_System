import { Router } from "express";
import authRoutes from "./auth/auth.routes";
import productRoutes from "./products/products.routes";
import orderRoutes from "./orders/order.routes";
import adminRoutes from "./admin/admin.routes";

const router = Router();
// const v1Router = Router();

// V1 Routes
router.use("/auth", authRoutes);
router.use("/products", productRoutes);
router.use("/orders", orderRoutes);
router.use("/admin", adminRoutes);

// Register V1


export default router;
