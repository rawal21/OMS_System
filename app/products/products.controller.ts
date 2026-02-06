import expressAsyncHandler from "express-async-handler";
import { createResponse } from "@/common/helper/respose.helper";
import type { Request , Response  } from "express";
import * as productService from "./products.service";
import createHttpError from "http-errors";



export const createProduct = expressAsyncHandler(async (req : Request , res : Response)=>{
    const user = req.user as any;
    const result = await productService.createProduct(req.body , user.id);
    res.send(createResponse(result , "Product created successfully"));
})

export const getAllProducts = expressAsyncHandler(async (req : Request , res : Response)=>{
    const result = await productService.getAllProducts();
    res.send(createResponse(result , "Products fetched successfully"));
})

export const getProductById = expressAsyncHandler(async (req : Request , res : Response)=>{
    const result = await productService.getProductById(Number(req.params.id));
    res.send(createResponse(result , "Product fetched successfully"));
})

export const updateStock = expressAsyncHandler(async (req : Request , res : Response)=>{
    const result = await productService.updateStock(Number(req.params.id) , req.body.stock);
    res.send(createResponse(result , "Stock updated successfully"));
})


