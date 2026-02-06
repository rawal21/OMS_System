import { type Response, type NextFunction } from "express";
import createHttpError from "http-errors";
import { type AuthRequest } from "./auth.middleware";
import { Role } from "@prisma/client";

export const roleAuth = (roles: Role[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    const user = req.user;
    if (!user) {
      return next(createHttpError(401, "Unauthorized"));
    }

    if (!roles.includes(user.role)) {
      return next(createHttpError(403, "You do not have permission to perform this action"));
    }

    next();
  };
};

import type { ErrorResponse } from "../helper/respose.helper";
import { type ErrorRequestHandler } from "express";

export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  const response: ErrorResponse = {
    success: false,
    error_code: (err?.status ?? 500) as number,
    message: (err?.message ?? "Something went wrong!") as string,
    data: err?.data ?? {},
  };

  res.status(response.error_code).send(response);
};

export default errorHandler;