import { Router } from "express";
import * as productController from "./products.controller";
import { authenticateJwt } from "@/common/middlewares/auth.middleware";
import * as productValidation from "./products.validation";
import { catchError } from "@/common/middlewares/catch-error";
import { roleAuth } from "@/common/middlewares/roleAuth.middleware";

const router = Router();

router.use(authenticateJwt as any);

router.post("/", roleAuth(["SUPPLIER", "ADMIN"]), productValidation.createProduct, catchError, productController.createProduct);
router.get("/", productController.getAllProducts);
router.get("/:id", productController.getProductById);
router.put("/:id", roleAuth(["SUPPLIER", "ADMIN"]), productValidation.updateStock, catchError, productController.updateStock);

export default router;
