import expressAsyncHandler from "express-async-handler";
import { createResponse } from "@/common/helper/respose.helper";
import type { Request, Response } from "express";
import * as adminService from "./admin.service";

export const getAnalytics = expressAsyncHandler(async (req: Request, res: Response) => {
  const result = await adminService.getAnalytics();
  res.send(createResponse(result, "Analytics fetched successfully"));
});
