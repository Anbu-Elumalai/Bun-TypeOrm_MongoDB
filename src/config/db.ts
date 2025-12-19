import "reflect-metadata";
import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "mongodb",
  url: Bun.env.MONGO_URL || "mongodb://127.0.0.1:27017/bun_app",
  entities: [__dirname + "/../entities/**/*.{ts,js}"],
  synchronize: true,
});
