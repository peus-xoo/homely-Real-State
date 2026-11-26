import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import Shell from "@/app/Components/Shell";
import { getOne } from "@/lib/data";
import { formatDate } from "@/lib/format";

export default function BlogPostPage({ params }: { params: Promise<{ id: string }> }) {
    return (
        <Suspense fallback={<div className="min-h-screen bg-[#172023]" />}>
            <BlogPost params={params} />
        </Suspense>
    );
}

async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = await getOne("posts", id);
    if (!post) notFound();

    return (
        <Shell>
            <Link href="/blog" className="text-sm font-semibold text-[#07BE8A]">← All articles</Link>
            <h1 className="type-h2 mt-4 max-w-3xl">{post.title}</h1>
            <p className="type-small mt-2 text-gray-500">{formatDate(post.created_at)} · {post.author}</p>
            <img src={post.image} alt={post.title} className="mt-6 aspect-[16/9] w-full rounded-2xl object-cover" />
            <div className="type-body mt-6 max-w-3xl whitespace-pre-line text-gray-700">{post.content}</div>
        </Shell>
    );
}