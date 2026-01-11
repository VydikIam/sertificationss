import { db } from "@/lib/db";
import Link from "next/link";
import { Plus } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function AdminBlogPage() {
    const allPosts = await db.posts.getAll();
    const posts = allPosts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    return (
        <div>
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-3xl font-bold text-slate-900">Блог</h1>
                <Link href="/admin/blog/new" className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2">
                    <Plus className="w-5 h-5" />
                    Создать статью
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {posts.map((post) => (
                    <div key={post.id} className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                        <h3 className="text-lg font-bold text-slate-900 mb-2">{post.title}</h3>
                        <div className="text-sm text-slate-500 mb-4">{post.date} • {post.category}</div>
                        <p className="text-slate-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                        <div className="flex items-center gap-2">
                            <Link href={`/admin/blog/${post.id}`} className="text-blue-500 text-sm font-medium hover:underline">Редактировать</Link>
                            <button className="text-red-500 text-sm font-medium hover:underline">Удалить</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
