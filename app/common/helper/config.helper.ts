import dotenv from "dotenv";
import process from "process";
import path from "path";

export const loadConfig = () => {
  const env = process.env.NODE_ENV ?? "local";
  const filepath = path.join(process.cwd(), `.env.${env}`);
  const fallbackPath = path.join(process.cwd(), ".env.local");
  
  dotenv.config({ path: filepath });
  dotenv.config({ path: fallbackPath }); 
  dotenv.config(); // Load .env if present

};