// Reads data for the PUBLIC website (used in server components).
import { supabase } from "./supabase";
import { SECTIONS } from "./siteConfig";
import { RESOURCES } from "./resources";

export type C = Record<string, string>;          // one section's texts
export type Content = Record<string, C>;         // all sections

// Section texts = defaults from siteConfig.ts, overridden by whatever the admin saved.
export async function getContent(): Promise<Content> {
    const { data, error } = await supabase.from("site_content").select("*");
    if (error) throw new Error(error.message);
    const out: Content = {};
    for (const [key, s] of Object.entries(SECTIONS)) {
        out[key] = Object.fromEntries(s.fields.map((x) => [x.name, x.def ?? ""]));
    }
    for (const row of data ?? []) if (out[row.key]) Object.assign(out[row.key], row.data);
    return out;
}

// A list: "listings" | "posts" | "testimonials" | "faqs" | "slides"
export async function getList(name: keyof typeof RESOURCES | string) {
    const r = RESOURCES[name];
    const { data, error } = await supabase.from(r.table).select("*").order(r.order[0], { ascending: r.order[1] });
    if (error) throw new Error(`${r.table}: ${error.message}`);
    return data ?? [];
}

export async function getOne(table: string, id: string) {
    const { data, error } = await supabase.from(table).select("*").eq("id", id).maybeSingle();
    if (error && error.code !== "22P02") throw new Error(error.message);
    return data;
}
