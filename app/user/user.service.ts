import { PrismaClient } from "@prisma/client";
import type { CreateUserDTO, IUser } from "./user.dto";

const prisma = new PrismaClient();

export const createUser = async (data: CreateUserDTO)  => {
    return await prisma.user.create({ data });
}

export const getUserById = async (id :number, select?: any): Promise<IUser | null> => {
    return await prisma.user.findUnique({where : {id}, select}) as any;
}

export const getUserByEmail = async (email :string, select?: any): Promise<IUser | null> => {
    return await prisma.user.findUnique({where : {email}, select}) as any;
}

export const getAllUsers = async () => {
    return await prisma.user.findMany();
}

export const updateUser = async (id :number, data :Partial<IUser>) => {
    return await prisma.user.update({where : {id}, data});
}

export const deleteUser = async (id :number) => {
    return await prisma.user.delete({where : {id}});
}
