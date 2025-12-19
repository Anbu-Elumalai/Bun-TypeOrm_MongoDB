import "dotenv/config";
import { AppDataSource } from "./config/db";
import { createApp } from "./app";

async function bootstrap() {
  try {
    await AppDataSource.initialize();
    console.log("MongoDB connected ✔");

    const app = createApp();
    const port = Bun.env.PORT || 3000;

    app.listen(port);
    app.get("/", () => {
      return {
        status: true,
        message: `Port: ${port} Working fine`
      };
    });
    console.log(`🚀 Server running on http://localhost:${port}`);
  } catch (error) {
    console.error("Server startup error:", error);
    process.exit(1);
  }
}

bootstrap();
