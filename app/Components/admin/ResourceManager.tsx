"use client";
// ONE component = full Add / Edit / Delete for ANY list (properties, posts, testimonials, faqs, slides).
// What it shows is decided by lib/resources.ts.
import { useCallback, useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { RESOURCES } from "@/lib/resources";
import FieldInput from "./FieldInput";

type Row = Record<string, any>;

export default function ResourceManager({ name }: { name: string }) {
    const cfg = RESOURCES[name];
    const [rows, setRows] = useState<Row[]>([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState<Row | null>(null);   // null = show the list, object = show the form
    const [editId, setEditId] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // READ
    const load = useCallback(async () => {
        const { data, error } = await supabase
            .from(cfg.table).select("*").order(cfg.order[0], { ascending: cfg.order[1] });
        if (error) setError(error.message);
        else setRows(data ?? []);
        setLoading(false);
    }, [cfg]);

    useEffect(() => { load(); }, [load]);

    const emptyForm = () =>
        Object.fromEntries(cfg.fields.map((f) => [f.name, f.def ?? (f.type === "number" ? 0 : "")]));

    const startAdd = () => { setEditId(null); setForm(emptyForm()); setError(""); };
    const startEdit = (row: Row) => {
        setEditId(row.id);
        setForm(Object.fromEntries(cfg.fields.map((f) => [f.name, row[f.name]])));
        setError("");
    };

    // CREATE or UPDATE
    const save = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form) return;
        setSaving(true);
        setError("");
        const payload: Row = { ...form };
        cfg.fields.forEach((f) => { if (f.type === "number") payload[f.name] = Number(payload[f.name] || 0); });

        const { error } = editId
            ? await supabase.from(cfg.table).update(payload).eq("id", editId)
            : await supabase.from(cfg.table).insert(payload);

        setSaving(false);
        if (error) { setError(error.message); return; }
        setForm(null);
        load();
    };

    // DELETE
    const remove = async (row: Row) => {
        if (!confirm(`Delete "${row[cfg.titleField]}"?`)) return;
        const { error } = await supabase.from(cfg.table).delete().eq("id", row.id);
        if (error) setError(error.message);
        else load();
    };

    // ---------- FORM VIEW ----------
    if (form) {
        return (
            <form onSubmit={save} className="max-w-2xl space-y-4 rounded-xl border bg-white p-6">
                <h1 className="text-2xl font-bold">{editId ? "Edit" : "Add"} · {cfg.label}</h1>
                {cfg.fields.map((f) => (
                    <FieldInput key={f.name} field={f} value={form[f.name]}
                        onChange={(v) => setForm((p) => ({ ...p, [f.name]: v }))} />
                ))}
                {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                <div className="flex gap-3">
                    <button disabled={saving} className="rounded-lg bg-emerald-600 px-5 py-2 text-sm font-semibold text-white disabled:opacity-50">
                        {saving ? "Saving..." : "Save"}
                    </button>
                    <button type="button" onClick={() => setForm(null)} className="rounded-lg border px-5 py-2 text-sm font-semibold">
                        Cancel
                    </button>
                </div>
            </form>
        );
    }

    // ---------- LIST VIEW ----------
    return (
        <div>
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-bold">{cfg.label}</h1>
                <button onClick={startAdd} className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white">
                    + Add new
                </button>
            </div>
            {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

            <div className="divide-y rounded-xl border bg-white">
                {loading && <p className="p-4 text-sm text-gray-500">Loading...</p>}
                {!loading && rows.length === 0 && <p className="p-4 text-sm text-gray-500">Nothing here yet.</p>}
                {rows.map((row) => (
                    <div key={row.id} className="flex items-center gap-4 p-3">
                        {cfg.imageField && row[cfg.imageField] && (
                            <img src={row[cfg.imageField]} alt="" className="h-14 w-20 rounded object-cover" />
                        )}
                        <p className="min-w-0 flex-1 truncate font-medium">{String(row[cfg.titleField]).replace(/\n/g, " ")}</p>
                        <button onClick={() => startEdit(row)} className="rounded-lg border px-3 py-1.5 text-sm font-semibold">Edit</button>
                        <button onClick={() => remove(row)} className="rounded-lg border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-600">Delete</button>
                    </div>
                ))}
            </div>
        </div>
    );
}
