import { db } from "@/lib/db";
import { Users, FileText, CheckCircle, Activity } from "lucide-react";

export const dynamic = 'force-dynamic';

export default async function AdminDashboard() {
    const apps = await db.applications.getAll();
    const posts = await db.posts.getAll();

    const newApps = apps.filter(a => a.status === 'new').length;
    const completedApps = apps.filter(a => a.status === 'completed').length;

    const stats = [
        { label: "Всего заявок", value: apps.length, icon: Users, color: "bg-blue-500" },
        { label: "Новые заявки", value: newApps, icon: Activity, color: "bg-emerald-500" },
        { label: "Завершено", value: completedApps, icon: CheckCircle, color: "bg-purple-500" },
        { label: "Статьи в блоге", value: posts.length, icon: FileText, color: "bg-orange-500" },
    ];

    return (
        <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Обзор системы</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                {stats.map((stat) => (
                    <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-white ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                            <div className="text-sm text-slate-500">{stat.label}</div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-100 p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Последние заявки</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-slate-100 text-sm text-slate-500">
                                <th className="py-3 px-4">Клиент</th>
                                <th className="py-3 px-4">Услуга</th>
                                <th className="py-3 px-4">Дата</th>
                                <th className="py-3 px-4">Статус</th>
                            </tr>
                        </thead>
                        <tbody>
                            {apps.slice(0, 5).map((app) => (
                                <tr key={app.id} className="border-b border-slate-50 hover:bg-slate-50">
                                    <td className="py-3 px-4 font-medium text-slate-900">{app.customerName}</td>
                                    <td className="py-3 px-4 text-slate-600">{app.serviceType}</td>
                                    <td className="py-3 px-4 text-slate-500">{new Date(app.date).toLocaleDateString()}</td>
                                    <td className="py-3 px-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${app.status === 'new' ? 'bg-green-100 text-green-700' :
                                                app.status === 'completed' ? 'bg-gray-100 text-gray-700' :
                                                    'bg-blue-100 text-blue-700'
                                            }`}>
                                            {app.status === 'new' ? 'Новая' : app.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {apps.length === 0 && <p className="text-center text-gray-500 py-4">Нет заявок</p>}
                </div>
            </div>
        </div>
    );
}
