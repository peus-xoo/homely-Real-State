"use client";
// ONE input for any field type (text, textarea, number, image). Used by both admin editors.
import type { Field } from "@/lib/siteConfig";
import ImageInput from "./ImageInput";

const box = "w-full rounded-lg border px-3 py-2 text-sm outline-none focus:border-emerald-500";

export default function FieldInput({ field, value, onChange }: {
    field: Field; value: any; onChange: (v: any) => void;
}) {
    return (
        <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">{field.label}</label>
            {field.type === "image" ? (
                <ImageInput value={value ?? ""} onChange={onChange} />
            ) : field.type === "textarea" ? (
                <textarea rows={4} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={box} />
            ) : (
                <input
                    type={field.type === "number" ? "number" : "text"}
                    value={value ?? ""}
                    onChange={(e) => onChange(e.target.value)}
                    className={box}
                />
            )}
        </div>
    );
}
