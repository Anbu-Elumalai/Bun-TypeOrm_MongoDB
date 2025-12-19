import Elysia from "elysia";
import { userRoutes } from "./user.route";


export const registerRoutes = (app: Elysia) =>
  app
    .use(userRoutes)

