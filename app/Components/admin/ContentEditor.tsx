"use client";
// Edits the one-off texts/images of every section (footer, headings, banners...).
// Sections and fields are defined in lib/siteConfig.ts. Saved into the "site_content" table.
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { SECTIONS } from "@/lib/siteConfig";
import FieldInput from "./FieldInput";

const defaultsOf = (key: string): Record<string, string> =>
    Object.fromEntries(SECTIONS[key].fields.map((f) => [f.name, f.def ?? ""]));

export default function ContentEditor() {
    const keys = Object.keys(SECTIONS);
    const [active, setActive] = useState(keys[0]);
    const [saved, setSaved] = useState<Record<string, Record<string, string>>>({});
    const [form, setForm] = useState<Record<string, string>>(defaultsOf(keys[0]));
    const [msg, setMsg] = useState("");
    const [saving, setSaving] = useState(false);

    // load everything saved so far
    useEffect(() => {
        supabase.from("site_content").select("*").then(({ data, error }) => {
            if (error) { setMsg(error.message); return; }
            const map: Record<string, Record<string, string>> = {};
            (data ?? []).forEach((r) => (map[r.key] = r.data));
            setSaved(map);
            setForm({ ...defaultsOf(keys[0]), ...(map[keys[0]] ?? {}) });
        });
    }, []); // eslint-disable-line react-hooks/exhaustive-deps

    const open = (key: string) => {
        setActive(key);
        setMsg("");
        setForm({ ...defaultsOf(key), ...(saved[key] ?? {}) });
    };

    const save = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true);
        const { error } = await supabase.from("site_content").upsert({ key: active, data: form }, { onConflict: "key" });
        setSaving(false);
        if (error) { setMsg(error.message); return; }
        setSaved((p) => ({ ...p, [active]: form }));
        setMsg("Saved. Refresh your website to see it.");
    };

    return (
        <div>
            <h1 className="text-2xl font-bold">Site content</h1>
            <p className="mb-5 text-sm text-gray-600">Pick a section, change the text or images, and save.</p>

            <div className="mb-5 flex flex-wrap gap-2">
                {keys.map((k) => (
                    <button key={k} onClick={() => open(k)}
                        className={`rounded-full px-4 py-1.5 text-sm font-semibold ${
                            active === k ? "bg-emerald-600 text-white" : "border bg-white text-gray-700"}`}>
                        {SECTIONS[k].label}
                    </button>
                ))}
            </div>

            <form onSubmit={save} className="max-w-2xl space-y-4 rounded-xl border bg-white p-6">
                {SECTIONS[active].fields.map((f) => (
                    <FieldInput key={active + f.name} field={f} value={form[f.name]}
                        onChange={(v) => setForm((p) => ({ ...p, [f.name]: v }))} />
                ))}
                {msg && <p className="rounded-lg bg-gray-50 p-3 text-sm text-gray-700">{msg}</p>}
                <button disabled={saving} className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">
                    {saving ? "Saving..." : "Save section"}
                </button>
            </form>
        </div>
    );
}
