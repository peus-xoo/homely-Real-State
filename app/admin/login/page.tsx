"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default function LoginPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    // already logged in? go straight to the dashboard
    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => { if (data.session) router.replace("/admin"); });
    }, [router]);

    const login = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) { setError(error.message); setLoading(false); }
        else router.push("/admin");
    };

    const box = "w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-emerald-500";
    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
            <form onSubmit={login} className="w-full max-w-sm space-y-4 rounded-2xl border bg-white p-8">
                <h1 className="text-2xl font-bold">Admin login</h1>
                <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className={box} />
                <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required className={box} />
                {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                <button disabled={loading} className="w-full rounded-lg bg-emerald-600 py-2 text-sm font-semibold text-white disabled:opacity-50">
                    {loading ? "Signing in..." : "Sign in"}
                </button>
            </form>
        </div>
    );
}
