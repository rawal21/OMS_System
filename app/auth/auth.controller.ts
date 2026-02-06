
import * as authService from "./auth.service"
import  { createResponse } from "@/common/helper/respose.helper";
import asyncHandler from "express-async-handler";
import { type Request, type Response, type NextFunction } from "express";
import { type IUser } from "../user/user.dto";
import { createUserTokens } from "@/common/service/jwt.service";
import * as userService from "../user/user.service";



export const register = asyncHandler(async (req: Request, res: Response) => {
  try {
    const result = await authService.register(req.body);
    res.send(createResponse(result, "User registered successfully"));
  } catch (error: any) {
    console.error("Registration error in controller:", error.message, error.stack);
    throw error;
  }
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const user = req.user as any; 
  
  const { password, ...userWithoutPassword } = user;
  const tokens = createUserTokens(userWithoutPassword);

  // Store refreshToken in DB
  await userService.updateUser(user.id!, { refToken: tokens.refreshToken });

  res.send(
    createResponse(
      {
        user: userWithoutPassword,
        tokens,
      },
      "Login successful"
    )
  );
});


export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
    const { refreshToken } = req.body;
    const result = await authService.refresh(refreshToken);
    res.send(createResponse(result, "Token refreshed"));
});

export const logout = asyncHandler(async (req: Request, res: Response) => {
  const userId = req.user?.id;
  
  if (userId) {
    // Clear from DB
    await userService.updateUser(userId, { refToken: null });
  }

  res.send(createResponse({}, "Logged out successfully"));
});