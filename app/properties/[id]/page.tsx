// /properties/<id>  (opened by "View details")
import Link from "next/link";
import { notFound } from "next/navigation";
import Shell from "@/app/Components/Shell";
import { getOne } from "@/lib/data";
import { money } from "@/lib/format";
import { Suspense } from "react";


 async function PropertyContent({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const p = await getOne("listings", id);
    if (!p) notFound();

    return (
        <Shell>
            <Link href="/#properties" className="text-sm font-semibold text-[#07BE8A]">← Back to properties</Link>
            <img src={p.image} alt={p.name} className="mt-4 aspect-[16/9] w-full rounded-2xl object-cover" />
            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="type-h2">{p.name}</h1>
                    <p className="type-body text-gray-500">{p.address}</p>
                </div>
                <span className="rounded-full bg-green-200 px-4 py-2 text-lg font-bold text-green-800">{money(p.price)}</span>
            </div>
            <ul className="mt-6 flex gap-8 border-y py-4 text-sm">
                <li>{p.beds} Bedrooms</li><li>{p.baths} Bathrooms</li><li>{p.area} m²</li>
            </ul>
            <p className="type-body mt-6 max-w-3xl whitespace-pre-line text-gray-600">{p.description}</p>
        </Shell>
    );
}

export default function PropertyPage({ params }: { params: Promise<{ id: string }> }) {
    return (
        <Suspense fallback={<div className="p-10">Loading...</div>}>
            <PropertyContent params={params} />
        </Suspense>
    );
}