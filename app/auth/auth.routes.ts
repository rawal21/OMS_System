
import { Router } from "express";
import * as authController from "./auth.controller";
import { authLimiter } from "@/common/middlewares/rate-limit.middleware";
import passport from "passport";
import * as authValidation from "./auth.validation"
import { catchError } from "@/common/middlewares/catch-error";
import { authenticateJwt } from "@/common/middlewares/auth.middleware";

const router = Router();

router.post("/register", authLimiter, authValidation.register, catchError, authController.register);
router.post(
  "/login",
  authLimiter,
  authValidation.login,
  catchError,
  passport.authenticate("login", { session: false }),
  authController.login
);
router.post("/refresh-token", authController.refreshToken);
router.post("/logout", authenticateJwt as any, authController.logout);

export default router;