import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import * as userService from "../../user/user.service"
import  type { IUser } from "@/user/user.dto";
import createHttpError from "http-errors";
export interface AuthRequest extends Request {
  user?: IUser;
}

export const authenticateJwt = async (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if(!authHeader) {
      next(createHttpError(401, "Missing authorization header"));
      return;
  }
  const token = authHeader?.split(" ")[1];
  try {
    const secret = process.env.JWT_SECRET || "secret";
    const payload: any = jwt.verify(token as string, secret);
    // attach user minimal info
    const user = await userService.getUserById(payload.sub);
    if (!user) {
        next(createHttpError(401, "Invalid token"));
        return;
    }
    req.user = user;
    next();
    } catch (err) {
      next(createHttpError(401, "Invalid token"));
  }
};















