import bodyParser from "body-parser";
import cors from "cors";
import express, { type Express, type Request, type Response } from "express";
import http from "http";
import morgan from "morgan";
import path from "path";
import { loadConfig } from "@/common/helper/config.helper";
loadConfig();

import routes from "@/routes";

import { type IUser } from "@/user/user.dto";
import { initPassport } from "@/common/service/jwt.service";
// import "./app/common/queue/booking.queue"; // Ensure BullMQ worker starts
import { globalLimiter } from "./app/common/middlewares/rate-limit.middleware";
import errorHandler from "./app/common/middlewares/roleAuth.middleware";


declare global {
  namespace Express {
    interface User extends Omit<IUser, "password"> {}
    interface Request {
      user?: User;
    }
  }
}

const port = Number(process.env.PORT || 5000);

export const app: Express = express();

app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:3000"],
    credentials: true,
  })
);
app.use(morgan("dev"));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(globalLimiter);
// Use process.cwd() to correctly locate uploads folder from project root
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

app.get("/", (req: Request, res: Response) => {
  res.send({ status: "ok" });
});

// set base path to /api
app.use("/api", routes);

// error handler
app.use(errorHandler);

const initApp = async (): Promise<void> => {
  try {
    // passport init
    initPassport();

    app.listen(port, () => console.log(`Server running on port ${port}`));
  } catch (err) {
    console.error("Failed to start server:", err);
  }
};


  void initApp();
