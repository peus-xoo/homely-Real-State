"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { RESOURCES } from "@/lib/resources";

export default function Dashboard() {
    const [counts, setCounts] = useState<Record<string, number>>({});

    useEffect(() => {
        Object.entries(RESOURCES).forEach(async ([key, r]) => {
            const { count } = await supabase.from(r.table).select("*", { count: "exact", head: true });
            setCounts((p) => ({ ...p, [key]: count ?? 0 }));
        });
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-bold">Dashboard</h1>
            <p className="mb-6 text-sm text-gray-600">Everything on your website can be changed from here.</p>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <Link href="/admin/content" className="rounded-xl border bg-white p-5 hover:shadow">
                    <p className="text-sm text-gray-500">Headings, footer, banners</p>
                    <p className="mt-1 text-xl font-bold">Site content →</p>
                </Link>
                {Object.entries(RESOURCES).map(([key, r]) => (
                    <Link key={key} href={`/admin/${key}`} className="rounded-xl border bg-white p-5 hover:shadow">
                        <p className="text-sm text-gray-500">{r.label}</p>
                        <p className="mt-1 text-3xl font-bold">{counts[key] ?? "..."}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}
