import { PrismaClient } from "@prisma/client";
import { CreateProductDTO } from "./products.dto";
import { prisma } from "@/common/primsa/prisma";



export const createProduct = async (
  productData: CreateProductDTO,
  supplierId: number
) => {
  return prisma.$transaction(async (tx) => {
    const product = await tx.product.create({
      data: {
        name: productData.name,
        baseUnit: productData.baseUnit,
        price: productData.price,
        supplierId,
      },
    });

    const inventory = await tx.inventory.create({
      data: {
        productId: product.id,
        stock: productData.initialStock,
      },
    });

    return { product, inventory };
  });
};

export const getAllProducts = async () => {
    return prisma.product.findMany(
        {
            include : {
                inventory : {
                    select : {
                        stock : true
                    },
                },
                supplier : {
                    select : {
                        id : true ,
                        name : true
                    },
                },
            },
        }
    );
}

export const getProductById = async (id: number) => {
    return prisma.product.findUnique({
        where : {
            id
        },
        include : {
            inventory : {
                select : {
                    stock : true
                },
            },
            supplier : {
                select : {
                    id : true ,
                    name : true
                },
            },
        },
    });
}

export const updateStock = async (id: number, stock: number) => {
    return prisma.inventory.update({
        where : {
            productId : id
        },
        data : {
            stock : stock
        },
    });
}


