"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import type { C } from "@/lib/data";
import { money } from "@/lib/format";

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

// c = heading texts, items = rows of the "listings" table (Admin -> Properties)
export default function Properties({ c, items }: { c: C; items: any[] }) {
    return (
        <section
            id="properties"
            className="section-y scroll-mt-20 bg-white font-['Bricolage_Grotesque'] text-black"
        >
            <div className="container-x flex flex-col gap-8 md:gap-12">
                {/* Heading */}
                <div className="mx-auto flex max-w-2xl flex-col items-center gap-3 text-center md:gap-4">
                    <p className="type-eyebrow">
                        <img src="/homeGreen.jpg" alt="" className="h-5 w-5" />
                        {c.eyebrow}
                    </p>
                    <h2 className="type-h2">{c.heading}</h2>
                    <p className="type-lead text-gray-500">{c.text}</p>
                </div>

                {/* Cards: 1 → 2 → 3 columns */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:gap-6 xl:grid-cols-3 2xl:gap-8">
                    {items.map((p) => (
                        <article
                            key={p.id}
                            className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg"
                        >
                            <img src={p.image} alt={p.name} className="aspect-[4/3] w-full object-cover" />

                            <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
                                <div className="flex items-start justify-between gap-3">
                                    <div className="min-w-0">
                                        <h3 className="type-h3 font-medium">{p.name}</h3>
                                        <p className="type-small mt-1 text-gray-500">{p.address}</p>
                                    </div>
                                    <span className="shrink-0 rounded-full bg-green-200 px-3 py-1 text-sm font-bold text-green-800">
                                        {money(p.price)}
                                    </span>
                                </div>

                                {/* Specs */}
                                <ul className="flex items-center justify-between gap-2 border-y border-gray-200 py-4 text-xs sm:text-sm">
                                    {[
                                        { icon: "/Simplification.jpg", label: plural(p.beds, "Bedroom") },
                                        { icon: "/Bathroom.jpg", label: plural(p.baths, "Bathroom") },
                                        { icon: "/Direction.jpg", label: `${p.area} m²` },
                                    ].map((spec) => (
                                        <li key={spec.label} className="flex flex-1 flex-col items-center gap-1 text-center">
                                            <img src={spec.icon} alt="" className="h-5 w-5" />
                                            {spec.label}
                                        </li>
                                    ))}
                                </ul>

                                <motion.div whileTap={{ scale: 0.96 }} whileHover={{ scale: 1.02 }} className="mt-auto">
                                    <Link
                                        href={`/properties/${p.id}`}
                                        className="flex cursor-pointer items-center justify-center gap-1 rounded-full bg-black px-4 py-2.5 text-sm text-white md:text-base"
                                    >
                                        View details <ArrowUpRight size={18} />
                                    </Link>
                                </motion.div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
