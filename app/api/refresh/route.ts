import jwt from "jsonwebtoken";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
    const refreshToken = req.cookies.get("refreshToken")?.value;

    if (!refreshToken) {
        return NextResponse.json(
            { message: "Refresh token missing" },
            { status: 401 }
        );
    }

    try {
        // Verify refresh token
        const decoded = jwt.verify(
            refreshToken,
            process.env.JWT_REFRESH_SECRET!
        ) as jwt.JwtPayload;

        // Generate new access token
        const newAccessToken = jwt.sign(
            { userId: decoded.userId },
            process.env.JWT_ACCESS_SECRET!,
            { expiresIn: "15m" }
        );

        return NextResponse.json({
            accessToken: newAccessToken,
        });

    } catch {
        return NextResponse.json(
            { message: "Invalid or expired refresh token" },
            { status: 401 }
        );
    }
}