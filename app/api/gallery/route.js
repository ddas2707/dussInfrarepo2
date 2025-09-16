// src/app/api/gallery/route.js
import fs from "fs";
import path from "path";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const uploadsDir = path.join(process.cwd(), "public/uploads");
        const files = fs.readdirSync(uploadsDir);

        // return file URLs
        const images = files.map((file) => `/uploads/${file}`);

        return NextResponse.json({ success: true, images });
    } catch (err) {
        return NextResponse.json({ success: false, error: err.message }, { status: 500 });
    }
}
