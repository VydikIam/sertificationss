import { db } from "@/lib/db";
import { BlogList } from "@/components/sections/BlogList";

// Force dynamic rendering to get fresh data
export const dynamic = 'force-dynamic';

export default async function BlogPage() {
    const allPosts = await db.posts.getAll();
    const posts = allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <main className="min-h-screen bg-gray-50">
            <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Блог и новости</h1>
                    <p className="text-gray-600 text-lg">Актуальная информация о сертификации, маркировке и законах.</p>
                </div>

                <BlogList initialPosts={posts} />
            </div>
        </main>
    );
}
