import { NextRequest, NextResponse } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

export function proxy(request: NextRequest) {
    const refreshToken = request.cookies.get("refreshToken")?.value;

    const pathname = request.nextUrl.pathname;
    const isLoginPage = request.nextUrl.pathname === "/login";

    let isAuthenticated = false;
    let role = "";

    if (refreshToken) {
        try {
            const decoded = jwt.verify(
                refreshToken,
                process.env.JWT_REFRESH_SECRET!
            )as JwtPayload;

            isAuthenticated = true;
            role = decoded.role;
        } catch {
            isAuthenticated = false;
        }
    }

    // Authenticated user cannot access login page
    if (isLoginPage && isAuthenticated) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // Unauthenticated user cannot access protected pages
    if (!isLoginPage && !isAuthenticated) {
        return NextResponse.redirect(new URL("/login", request.url));
    }
    const routePermissions: Record<string, string[]> = {
        "/about": ["admin", "user"],
        "/reports": ["admin", "editor"],
    };

    const allowedRoles = routePermissions[pathname];

    if (allowedRoles && !allowedRoles.includes(role)) {
        return NextResponse.redirect(new URL("/", request.url));
    }

    // 3. Continue to the requested route
    return NextResponse.next();
}

// 4. Define which routes Proxy will execute on
export const config = {
    matcher: ["/login", "/", "/about", "/reports"],
};
