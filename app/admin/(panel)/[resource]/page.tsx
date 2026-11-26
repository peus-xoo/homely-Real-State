"use client";
import { Suspense } from "react";
import { useParams } from "next/navigation";
import ResourceManager from "@/app/Components/admin/ResourceManager";
import { RESOURCES } from "@/lib/resources";

function Inner() {
    const { resource } = useParams<{ resource: string }>();
    if (!RESOURCES[resource]) return <p>Unknown section.</p>;
    return <ResourceManager key={resource} name={resource} />;
}

export default function ResourcePage() {
    return (
        <Suspense fallback={<p className="text-gray-500">Loading...</p>}>
            <Inner />
        </Suspense>
    );
}