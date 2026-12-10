export async function login(email: string, password: string) {
    const res = await fetch("/api/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password, role: "admin" }),
    });

    if (!res.ok) {
        throw new Error("Login failed");
    }

    const data = await res.json();

    return {
        accessToken: data.accessToken,
        role: data.role,
    };}