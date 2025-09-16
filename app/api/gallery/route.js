import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";
export const GET = async () => {
    try {
        const uploadDir = path.join(process.cwd(), "public/uploads");
        if (!fs.existsSync(uploadDir)) {
            return NextResponse.json({ images: [] });
        }
        const files = fs.readdirSync(uploadDir);
        const images = files.map((file) => `/uploads/${file}`);
        return NextResponse.json({ images });
    } catch (err) {
        console.error("Error loading gallery:", err);
        return NextResponse.json({ error: "Failed to load images" }, { status: 500 });
    }
};
