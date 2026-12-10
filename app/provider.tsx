
"use client";

import {
    createContext,
    useContext,
    useState,
    type ReactNode,
} from "react";

type AuthContextType = {
    email: string;
    setEmail: (value: string) => void;
    password: string;
    setPassword: (value: string) => void;
    accessToken: string;
    setAccessToken: (value: string) => void;
    role: string;
    setRole: (value: string) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }

    return context;
}

export default function Providers({
                                      children,
                                  }: {
    children: ReactNode;
}) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [accessToken, setAccessToken] = useState("");
    const [role, setRole] = useState("");

    return (
        <AuthContext.Provider
            value={{
                email,
                setEmail,
                password,
                setPassword,
                accessToken,
                setAccessToken,
                role,
                setRole,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
