import { Router } from "express";
import * as adminController from "./admin.controller";
import { authenticateJwt } from "@/common/middlewares/auth.middleware";
import { roleAuth } from "@/common/middlewares/roleAuth.middleware";

const router = Router();

router.use(authenticateJwt as any);
router.use(roleAuth(["ADMIN"]));

router.get("/analytics", adminController.getAnalytics);

export default router;
