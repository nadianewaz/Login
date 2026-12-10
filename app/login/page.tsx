
"use client";

import { useState, type FormEvent } from "react";
import { login } from "@/lib/auth";
import { fetchProfile } from "@/lib/api";
import { useRouter } from "next/navigation";
import {useAuth} from "@/app/provider";


export default function Login() {
    const {
        email,
        setEmail,
        password,
        setPassword,
        accessToken,
        setAccessToken,
        setRole,
    } = useAuth();

    const [profile, setProfile] = useState<unknown>(null);

    const router = useRouter();


    async function handleLogin(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        try {
            const data = await login(email, password);

            setAccessToken(data.accessToken);
            setRole(data.role);

            router.push("/");
        } catch (error) {
            console.error(error);
        }
    }

    async function handleGetProfile() {
        try {
            const data = await fetchProfile(accessToken);
            console.log(data);
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <>
            <div className="login-container">
                <form onSubmit={handleLogin} className="login-form">
                    <h2>Welcome Back</h2>
                    <p>Please login to your account</p>

                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Login</button>
                </form>

                <button
                    type="button"
                    onClick={handleGetProfile}
                    disabled={!accessToken}
                >
                </button>
                {profile !== null && (
                    <pre>{JSON.stringify(profile, null, 2)}</pre>
                )}
            </div>
        </>
    );
}
