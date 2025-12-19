import { Elysia } from "elysia";
import { swagger } from "@elysiajs/swagger";
import { logger } from "./middlewares/logger";
import { registerRoutes } from "./routes/base.route";

export const createApp = () => {
  return new Elysia()
    .use(
      swagger({
        path: "/swagger",
        documentation: {
          info: {
            title: "Bun + Elysia API",
            version: "1.0.0",
            description: "API Documentation"
          }
        }
      })
    )
    .use(logger())
    .use(new Elysia({ prefix: "/api" }).use(registerRoutes)  // <-- Auto-loaded routes under /api
    );
};
