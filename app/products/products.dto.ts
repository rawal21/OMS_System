import { Unit } from "@prisma/client";

export interface CreateProductDTO {
  name: string;
  baseUnit: Unit;
  price: number;
  initialStock: number;
}

export interface UpdateStockDTO {
  stock: number;
}
