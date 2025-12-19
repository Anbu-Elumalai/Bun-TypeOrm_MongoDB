import fs from "fs";
import path from "path";
import { fileTypeFromBuffer } from 'file-type';
import { StatusCodes } from "http-status-codes";
// import ApiError from "../utils/error";

class ImageService {
    // -------------------------------
    // Save base64 image
    // -------------------------------
    async imageUpload(base64: string, folder: string, fileName: string, oldFileName?: string) {
        try {
            const base64Data = base64.replace(/^data:.*;base64,/, "");
            const buffer = Buffer.from(base64Data, "base64");

            const folderPath = path.join("public", folder);

            if (!fs.existsSync(folderPath)) {
                fs.mkdirSync(folderPath, { recursive: true });
            }

            // Delete old file (if needed)
            if (oldFileName) {
                const oldPath = path.join("public", oldFileName);
                if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
            }

            const filePath = path.join(folderPath, fileName);

            await Bun.write(filePath, buffer); // Bun-native

            return filePath;
        } catch (error) {
            console.error("Error uploading base64:", error);
            return false;
        }
    }

    // -------------------------------
    // Save uploaded FILE from Elysia (file: t.File())
    // -------------------------------
    async fileUpload(file: File, folder: string, fileName: string, oldFileName?: string) {
        try {
            const folderPath = path.join("public", folder);

            if (!fs.existsSync(folderPath)) {
                fs.mkdirSync(folderPath, { recursive: true });
            }
            // Remove old file
            if (oldFileName) {
                const oldPath = path.join("public", oldFileName);
                if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
            }

            const buffer = Buffer.from(await file.arrayBuffer());
            await this.validateImage(buffer);

            const filePath = path.join(folderPath, fileName);

            await Bun.write(filePath, buffer); // FAST!!

            return filePath;
        } catch (error) {
            console.error("Error saving file:", error);
            return false;
        }
    }

    // -------------------------------
    // Delete image
    // -------------------------------
    async deleteImage(folder: string, fileName: string) {
        try {
            const filePath = path.join("public", folder, fileName);

            if (fs.existsSync(filePath)) {
                fs.unlinkSync(filePath);
            }

            return true;
        } catch (error) {
            console.error("Error deleting file:", error);
            return false;
        }
    }


    async validateImage(file: Buffer) {
    const allowed = ["image/jpeg", "image/png", "image/heic"];

    // Convert file → buffer
    // const imageBuffer = Buffer.from(await file.arrayBuffer());

    console.log("Size:", file.length / (1024 * 1024), "MB");

    // Max 1MB
    const maxSize = 1 * 1024 * 1024;

    if (file.length > maxSize) {
        return {
            status: 400,
            message: "Image too large (max 1MB)"
        }
    }

    const type = await fileTypeFromBuffer(file);
    if (!type || !allowed.includes(type.mime)) {
        return {
            status: 400,
            message: "Invalid format (only jpg, png, heic)"
        }
    }

    return true;
}

}

const imageService = new ImageService();
export default imageService;
