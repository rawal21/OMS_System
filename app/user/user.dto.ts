import { baseSchema } from "@/common/dto/baseScheme";
import { Role } from "@prisma/client";

export interface IUser extends baseSchema {
    name: string;
    email: string;
    password?: string;
    role: Role;
    refToken?: string | null;
}



export interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
  role: Role;
}
