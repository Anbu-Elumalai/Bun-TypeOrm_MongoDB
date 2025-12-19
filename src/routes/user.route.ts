import { Elysia, t } from "elysia";
import { UserController } from "../controllers/user.controller";
import { createUserSchema } from "../requests/user.add";
import { createListSchema } from "../requests/list";

export const userRoutes = (app: Elysia) =>
  app
    .get("/users", UserController.list, { query: createListSchema })
    .post("/users", UserController.create, { body: createUserSchema });
