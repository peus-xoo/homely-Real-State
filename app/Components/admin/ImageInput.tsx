"use client";
// Image picker for the admin forms: upload a file to Supabase Storage (bucket "images")
// OR type/paste a link or a /public path like /Serenity.jpg
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ImageInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState("");

    const upload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setBusy(true);
        setErr("");
        const path = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9.]/g, "-")}`;
        const { error } = await supabase.storage.from("images").upload(path, file);
        if (error) setErr(error.message);
        else onChange(supabase.storage.from("images").getPublicUrl(path).data.publicUrl);
        setBusy(false);
    };

    return (
        <div className="space-y-2">
            {value && <img src={value} alt="" className="h-28 rounded-lg border object-cover" />}
            <input type="file" accept="image/*" onChange={upload} className="block text-sm" />
            {busy && <p className="text-sm text-gray-500">Uploading...</p>}
            {err && <p className="text-sm text-red-600">{err}</p>}
            <input
                value={value ?? ""}
                onChange={(e) => onChange(e.target.value)}
                placeholder="...or paste a link / path (example: /Serenity.jpg)"
                className="w-full rounded-lg border px-3 py-2 text-sm"
            />
        </div>
    );
}
