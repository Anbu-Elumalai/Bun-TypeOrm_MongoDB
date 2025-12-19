import { Elysia } from "elysia";
import jwt from 'jsonwebtoken'
export const authMiddleware = new Elysia({ name: "auth" })
    .derive(({ headers }) => {
        const token = headers.authorization?.replace("Bearer ", "");

        if (!token) {
            throw new Error("Unauthorized");
        }
        const JWT_SECRET = process.env.JWT_SECRET;
        if (!JWT_SECRET) throw new Error("JWT_SECRET is missing");

        const decoded = jwt.verify(token, JWT_SECRET);


        return { decoded };
    });
