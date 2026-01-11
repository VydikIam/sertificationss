import { db } from "@/lib/db";

export const dynamic = 'force-dynamic';

export default async function ApplicationsPage() {
    const apps = await db.applications.getAll();

    return (
        <div>
            <h1 className="text-3xl font-bold text-slate-900 mb-8">Управление заявками</h1>
            <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-slate-50">
                        <tr className="border-b border-slate-200 text-sm font-semibold text-slate-600">
                            <th className="py-4 px-6">ID</th>
                            <th className="py-4 px-6">Клиент</th>
                            <th className="py-4 px-6">Контакты</th>
                            <th className="py-4 px-6">Услуга</th>
                            <th className="py-4 px-6">Сообщение</th>
                            <th className="py-4 px-6">Статус</th>
                        </tr>
                    </thead>
                    <tbody>
                        {apps.map((app) => (
                            <tr key={app.id} className="border-b border-slate-100 hover:bg-slate-50/50">
                                <td className="py-4 px-6 text-sm text-slate-500 font-mono">{app.id}</td>
                                <td className="py-4 px-6 font-medium text-slate-900">{app.customerName}</td>
                                <td className="py-4 px-6 text-sm text-slate-600">
                                    <div>{app.contactPerson}</div>
                                    <div className="text-slate-400">{app.email}</div>
                                    <div className="text-slate-400">{app.phone}</div>
                                </td>
                                <td className="py-4 px-6 text-slate-600">{app.serviceType}</td>
                                <td className="py-4 px-6 text-slate-500 text-sm max-w-xs truncate">{app.message}</td>
                                <td className="py-4 px-6">
                                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-lg font-medium">
                                        {app.status}
                                    </span>
                                    {/* Add action buttons here (e.g. Change Status) */}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
