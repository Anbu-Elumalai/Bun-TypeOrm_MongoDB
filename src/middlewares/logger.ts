import { Elysia } from "elysia";

export const logger = () =>
  new Elysia({ name: "logger" }).onRequest(({ request }) => {
    console.log(request.method, request.url);
  });
