
import jwt from "jsonwebtoken";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    const { email, password } = await req.json();

    const users = [
        {
            id: "1",
            email: "nadia@gmail.com",
            password: 1234,
            role: "admin"
        },
        {
            id: "2",
            email: "editor@gmail.com",
            password: 1234,
            role: "editor"
        },
        {
            id: "3",
            email: "user@gmail.com",
            password: 1234,
            role: "user"
        }
    ];

    // Find user by email
    const user = users.find(
        (u) => u.email === email
    );

    // Validate credentials
    if (!user || Number(password) !== user.password) {
        return NextResponse.json(
            { message: "Invalid email or password" },
            { status: 401 }
        );
    }

    // Generate access token
    const accessToken = jwt.sign(
        {
            userId: user.id,
            role: user.role
        },
        process.env.JWT_ACCESS_SECRET!,
        { expiresIn: "15m" }
    );

    // Generate refresh token
    const refreshToken = jwt.sign(
        {
            userId: user.id
        },
        process.env.JWT_REFRESH_SECRET!,
        { expiresIn: "7d" }
    );

    const response = NextResponse.json({
        accessToken,
        role: user.role,
    });

    // Store refresh token in HttpOnly cookie
    response.cookies.set("refreshToken", refreshToken, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60
    });

    return response;
}
