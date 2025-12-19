import { t } from "elysia";

export const createListSchema = t.Object({
   
    limit: t.Number(),
    page: t.Number(),
});
