"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setError("");

        const formData = new FormData(e.currentTarget);

        const result = await signIn("credentials", {
            username: formData.get("username"),
            password: formData.get("password"),
            redirect: false,
        });

        if (result?.error) {
            setError("Invalid username or password.");
            setLoading(false);
        } else {
            router.push("/admin");
        }
    }

    return (
        <div className="min-h-screen bg-[#111827] flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="text-center mb-10">
                    <div className="w-16 h-16 rounded-2xl bg-yellow-400 flex items-center justify-center mx-auto mb-4">
                        <span className="text-black font-bold text-2xl">A</span>
                    </div>
                    <h1 className="text-white text-2xl font-bold">Admin Login</h1>
                    <p className="text-gray-400 text-sm mt-1">Asif&apos;s Melting Pot</p>
                </div>

                {/* Card */}
                <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div className="space-y-2">
                            <label className="text-gray-300 text-sm font-medium block">Username</label>
                            <input
                                name="username"
                                type="text"
                                required
                                autoComplete="username"
                                placeholder="Enter your username"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 transition-colors"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-gray-300 text-sm font-medium block">Password</label>
                            <input
                                name="password"
                                type="password"
                                required
                                autoComplete="current-password"
                                placeholder="Enter your password"
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-yellow-400 transition-colors"
                            />
                        </div>

                        {error && (
                            <p className="text-red-400 text-sm bg-red-400/10 px-4 py-2 rounded-lg">
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-yellow-400 hover:bg-yellow-300 disabled:opacity-50 text-black font-semibold py-3 rounded-lg transition-colors"
                        >
                            {loading ? "Signing in…" : "Sign In"}
                        </button>
                    </form>
                </div>

                <p className="text-center text-gray-600 text-xs mt-6">
                    Restricted — authorised personnel only
                </p>
            </div>
        </div>
    );
}
