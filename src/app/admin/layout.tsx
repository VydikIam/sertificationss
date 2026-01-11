"use client";

import Link from "next/link";
import { LayoutDashboard, FileText, Settings, LogOut, Users, Globe } from "lucide-react";
import { useRouter } from "next/navigation";

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const router = useRouter();

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        window.location.href = '/admin/login';
    };

    return (
        <div className="flex min-h-screen bg-slate-100">
            <aside className="w-64 bg-slate-900 text-white flex-shrink-0 relative">
                <div className="p-6">
                    <div className="text-xl font-bold flex items-center gap-2">
                        <div className="w-6 h-6 bg-emerald-500 rounded"></div>
                        Admin Panel
                    </div>
                </div>
                <nav className="mt-6 px-4 space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
                        <LayoutDashboard className="w-5 h-5 text-emerald-500" />
                        Дашборд
                    </Link>
                    <Link href="/admin/applications" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
                        <Users className="w-5 h-5 text-emerald-500" />
                        Заявки
                    </Link>
                    <Link href="/admin/blog" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
                        <FileText className="w-5 h-5 text-emerald-500" />
                        Блог
                    </Link>
                    <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 transition-colors">
                        <Settings className="w-5 h-5 text-emerald-500" />
                        Настройки
                    </Link>

                    <div className="my-4 border-t border-slate-700 mx-2"></div>

                    <Link href="/" className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-slate-800 text-slate-300 transition-colors">
                        <Globe className="w-5 h-5" />
                        На сайт
                    </Link>
                </nav>
                <div className="absolute bottom-4 left-4 right-4">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-500/10 text-red-400 transition-colors"
                    >
                        <LogOut className="w-5 h-5" />
                        Выйти
                    </button>
                </div>
            </aside>
            <main className="flex-1 p-8 overflow-y-auto">
                {children}
            </main>
        </div>
    );
}
