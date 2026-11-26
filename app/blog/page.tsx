import Link from "next/link";
import { Suspense } from "react";
import Shell from "@/app/Components/Shell";
import { getList } from "@/lib/data";
import { formatDate } from "@/lib/format";

export default function BlogPage() {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#172023]" />}>
            <BlogList />
        </Suspense>
    );
}

async function BlogList() {
    const posts = await getList("posts");
    return (
        <Shell>
            <h1 className="type-h2">Blog</h1>
            <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
                {posts.map((post) => (
                    <Link key={post.id} href={`/blog/${post.id}`}>
                        <img src={post.image} alt={post.title} className="aspect-[4/3] w-full rounded-2xl object-cover" />
                        <h3 className="type-h3 mt-4 font-medium">{post.title}</h3>
                        <p className="type-small mt-1 text-gray-500">{formatDate(post.created_at)}</p>
                    </Link>
                ))}
            </div>
        </Shell>
    );
}