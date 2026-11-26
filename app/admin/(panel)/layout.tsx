"use client";
import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase";
import { RESOURCES } from "@/lib/resources";

const links = [
    { href: "/admin", label: "Dashboard" },
    { href: "/admin/content", label: "Site content" },
    ...Object.entries(RESOURCES).map(([key, r]) => ({ href: `/admin/${key}`, label: r.label })),
];

function SidebarNav() {
    const pathname = usePathname();
    return (
        <nav className="flex flex-wrap gap-2 md:flex-col">
            {links.map((l) => {
                const active = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
                return (
                    <Link key={l.href} href={l.href}
                        className={`rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-emerald-600 text-white" : "hover:bg-white/10"}`}>
                        {l.label}
                    </Link>
                );
            })}
        </nav>
    );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [email, setEmail] = useState<string | null>(null);

    useEffect(() => {
        supabase.auth.getSession().then(({ data }) => {
            if (!data.session) router.replace("/admin/login");
            else setEmail(data.session.user.email ?? "admin");
        });
        const { data: l } = supabase.auth.onAuthStateChange((_e, s) => { if (!s) router.replace("/admin/login"); });
        return () => l.subscription.unsubscribe();
    }, [router]);

    if (!email) return <p className="p-8 text-gray-500">Checking login...</p>;

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 md:flex">
            <aside className="bg-[#172023] p-4 text-gray-200 md:min-h-screen md:w-60">
                <p className="text-lg font-bold text-white">Homely Admin</p>
                <p className="mb-4 truncate text-xs text-gray-400">{email}</p>
                <Suspense fallback={null}>
                    <SidebarNav />
                </Suspense>
                <div className="mt-4 flex gap-2 border-t border-white/10 pt-4 md:flex-col">
                    <Link href="/" target="_blank" className="rounded-lg px-3 py-2 text-sm hover:bg-white/10">View website ↗</Link>
                    <button onClick={async () => { await supabase.auth.signOut(); router.replace("/admin/login"); }}
                        className="rounded-lg px-3 py-2 text-left text-sm hover:bg-white/10">Log out</button>
                </div>
            </aside>
            <section className="flex-1 p-6">{children}</section>
        </div>
    );
}