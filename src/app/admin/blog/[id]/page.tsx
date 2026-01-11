"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2, Save } from "lucide-react";
import Link from "next/link";
import { BlogPost } from "@/lib/db";

export default function EditPostPage({ params }: { params: { id: string } }) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [post, setPost] = useState<BlogPost | null>(null);

    useEffect(() => {
        // Determine if we are creating new or editing
        if (params.id === 'new') {
            setFetching(false);
            setPost({
                id: '',
                slug: '',
                title: '',
                excerpt: '',
                content: '',
                category: 'Новости',
                date: new Date().toISOString().split('T')[0],
                imageUrl: ''
            });
            return;
        }

        async function fetchPost() {
            try {
                const res = await fetch('/api/posts');
                const posts: BlogPost[] = await res.json();
                const found = posts.find(p => p.id === params.id);
                if (found) setPost(found);
            } catch (e) {
                console.error(e);
            } finally {
                setFetching(false);
            }
        }
        fetchPost();
    }, [params.id]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!post) return;
        setLoading(true);

        try {
            const method = params.id === 'new' ? 'POST' : 'PUT';
            // For simplicity in this mock, we reuse the POST endpoint or assume a PUT exists
            // Since our mock API only had POST/GET, let's update it to handle edits or just use POST to overwrite/create

            const res = await fetch('/api/posts', {
                method: method === 'POST' ? 'POST' : 'PUT', // We need to implement PUT
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(post),
            });

            if (res.ok) {
                router.push('/admin/blog');
                router.refresh();
            }
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }

    if (fetching) return <div className="p-8 text-center">Загрузка...</div>;
    if (!post) return <div className="p-8 text-center">Статья не найдена</div>;

    return (
        <div>
            <div className="flex items-center gap-4 mb-8">
                <Link href="/admin/blog" className="text-slate-500 hover:text-slate-900 transition-colors">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <h1 className="text-3xl font-bold text-slate-900">
                    {params.id === 'new' ? 'Новая статья' : 'Редактировать статью'}
                </h1>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-8 max-w-4xl">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Заголовок</label>
                            <input
                                required
                                value={post.title}
                                onChange={e => setPost({ ...post, title: e.target.value })}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Slug (URL)</label>
                            <input
                                required
                                value={post.slug}
                                onChange={e => setPost({ ...post, slug: e.target.value })}
                                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Категория</label>
                        <select
                            value={post.category}
                            onChange={e => setPost({ ...post, category: e.target.value })}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                        >
                            <option>Новости</option>
                            <option>Гайды</option>
                            <option>Законы</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Краткое описание</label>
                        <textarea
                            required
                            rows={3}
                            value={post.excerpt}
                            onChange={e => setPost({ ...post, excerpt: e.target.value })}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Содержание</label>
                        <textarea
                            required
                            rows={15}
                            value={post.content}
                            onChange={e => setPost({ ...post, content: e.target.value })}
                            className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none font-mono text-sm"
                        />
                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-3 rounded-lg font-bold flex items-center gap-2 transition-colors disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin" /> : <Save className="w-5 h-5" />}
                            Сохранить
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
