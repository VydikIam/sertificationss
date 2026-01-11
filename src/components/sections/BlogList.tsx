"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { BlogPost } from "@/lib/db";

interface BlogListProps {
    initialPosts: BlogPost[];
}

export function BlogList({ initialPosts }: BlogListProps) {
    const [searchQuery, setSearchQuery] = useState("");

    const filteredPosts = initialPosts.filter((post) =>
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div>
            <div className="relative mb-12 max-w-xl">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-accent focus:border-accent sm:text-sm transition-all shadow-sm"
                    placeholder="Поиск по статьям..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {filteredPosts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredPosts.map((post) => (
                        <article key={post.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 group">
                            <div className="h-48 bg-slate-100 relative overflow-hidden">
                                {post.imageUrl ? (
                                    <img
                                        src={post.imageUrl}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <div className="absolute inset-0 flex items-center justify-center text-gray-400 bg-slate-200">
                                        <img src="/logo.png" className="w-12 h-12 opacity-20 grayscale" alt="placeholder" />
                                    </div>
                                )}
                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-accent text-white text-xs font-bold rounded-full shadow-lg">
                                        {post.category}
                                    </span>
                                </div>
                            </div>
                            <div className="p-6">
                                <div className="text-xs text-gray-400 mb-2">{new Date(post.date).toLocaleDateString('ru-RU')}</div>
                                <h2 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-accent transition-colors line-clamp-2">{post.title}</h2>
                                <p className="text-gray-600 mb-4 line-clamp-3 text-sm">{post.excerpt}</p>
                                <Link href={`/blog/${post.slug}`} className="inline-flex items-center text-primary font-bold hover:text-accent transition-colors text-sm">
                                    Читать далее
                                    <span className="ml-2 group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 bg-white rounded-3xl border border-dashed border-gray-300">
                    <p className="text-gray-500 text-lg">По вашему запросу ничего не найдено</p>
                    <button
                        onClick={() => setSearchQuery("")}
                        className="mt-4 text-accent font-bold hover:underline"
                    >
                        Сбросить поиск
                    </button>
                </div>
            )}
        </div>
    );
}
