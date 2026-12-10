import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.split(" ")[1];

    if (!token) {
        return NextResponse.json(
            { message: "Unauthorized" },
            { status: 401 }
        );
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_ACCESS_SECRET!
        );

        return NextResponse.json({
            message: "Protected data",
            user: decoded,
        });

    } catch {
        return NextResponse.json(
            { message: "Invalid or expired access token" },
            { status: 401 }
        );
    }
}