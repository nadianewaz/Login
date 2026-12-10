// Protected rout fetch API

export async function fetchProfile(accessToken: string) {
    const res = await fetch("/api/profile", {
        headers: {
            Authorization: `Bearer ${accessToken}`,
        },
    });

    const data = await res.json();

    return data;
}