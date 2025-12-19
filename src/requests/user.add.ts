import { t } from "elysia";

export const createUserSchema = t.Object({
    name: t.String(),
    email: t.String({ format: "email" }),
    file: t.File(),
    // file1: t.File()

});
