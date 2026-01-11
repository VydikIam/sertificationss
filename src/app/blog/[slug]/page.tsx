import { db } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface Props {
    params: { slug: string };
}

export default async function BlogPostPage({ params }: Props) {
    const post = await db.posts.getBySlug(params.slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-white">
            <article className="pt-32 pb-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link href="/blog" className="inline-flex items-center text-gray-500 hover:text-accent mb-8 transition-colors">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Назад в блог
                </Link>
                <header className="mb-8">
                    <div className="text-accent font-medium mb-4">{post.category}</div>
                    <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">{post.title}</h1>
                    <div className="text-gray-500">{post.date}</div>
                </header>
                <div className="prose prose-lg prose-blue max-w-none text-gray-700">
                    {post.content}
                </div>
            </article>
        </main>
    );
}
