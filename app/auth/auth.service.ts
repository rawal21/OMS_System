import * as userService from "@/user/user.service";
import { RegisterDTO } from "./auth.dto";
import createHttpError from "http-errors";
import bcrypt from "bcrypt";
import * as jwtService from "@/common/service/jwt.service";



export const register = async (data : RegisterDTO) => {
    const existingUser = await userService.getUserByEmail(data.email);
    if(existingUser) {
        throw  createHttpError(400, "User already exists");
    }
 const hashedPassword = await bcrypt.hash(data.password, 12);
  const user = await userService.createUser({ ...data, password: hashedPassword });
  const userPlain = user ;
  const tokens = jwtService.createUserTokens(userPlain);
  await userService.updateUser(userPlain.id as  number, { refToken: tokens.refreshToken });
  return { user: userPlain, tokens };
    
}

export const refresh = async (refreshToken: string) => {
    const decoded = jwtService.verifyToken(refreshToken);
    const user = await userService.getUserById(decoded.id as number);
    if (!user || (user as any).refToken !== refreshToken) throw createHttpError(401, "Invalid refresh token");

    const tokens = jwtService.createUserTokens(user);
    await userService.updateUser(user.id as number, { refToken: tokens.refreshToken });
    return tokens;
}