
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/app/provider";

export default function Navbar() {
    const router = useRouter();

    const {
        role,
        setEmail,
        setPassword,
        setAccessToken,
    } = useAuth();

    const navItems = [
        {
            name: "Home",
            href: "/",
            roles: ["admin", "editor", "user"],
        },
        {
            name: "Reports",
            href: "/reports",
            roles: ["admin", "editor"],
        },
        {
            name: "About",
            href: "/about",
            roles: ["admin", "user"],
        },
    ];

    const filteredNavItems = navItems.filter((item) =>
        item.roles.includes(role)
    );

    async function handleLogout() {
        try {
            const res = await fetch("/api/logout", {
                method: "POST",
            });

            if (!res.ok) {
                throw new Error("Logout failed");
            }

            setAccessToken("");
            setEmail("");
            setPassword("");

            router.replace("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        }
    }

    return (
        <nav className="w-full border-b border-gray-200 bg-white px-6 py-4">
            <div className="mx-auto flex max-w-6xl items-center justify-between">
                <h1 className="text-xl font-bold text-gray-900">
                    Business Intel
                </h1>

                <div className="flex items-center gap-6 text-sm font-medium text-gray-600">

                    {filteredNavItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="hover:text-blue-600"
                        >
                            {item.name}
                        </Link>
                    ))}

                    <Link href="/login" className="hover:text-blue-600">
                        Login
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="hover:text-blue-600"
                    >
                        Logout
                    </button>

                </div>
            </div>
        </nav>
    );
}
