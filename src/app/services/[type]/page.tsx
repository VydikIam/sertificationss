import { notFound } from "next/navigation";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

const servicesDetails: Record<string, { title: string; content: string }> = {
    certification: {
        title: "Сертификация ТР ТС",
        content: "Полное сопровождение процесса сертификации продукции согласно техническим регламентам Таможенного Союза.",
    },
    declaration: {
        title: "Декларирование",
        content: "Помощь в регистрации деклараций о соответствии. Быстро, легально, с внесением в реестр ФСА.",
    },
    tu: {
        title: "Разработка ТУ",
        content: "Разработка технических условий (ТУ) и стандартов организации (СТО) под вашу продукцию.",
    },
    markirovka: {
        title: "Честный Знак",
        content: "Подключение к системе Честный Знак. Заказ кодов маркировки, настройка оборудования и ПО.",
    },
    labels: {
        title: "Этикетки и Упаковка",
        content: "Аудит и разработка макетов этикеток в соответствии с требованиями технических регламентов.",
    },
    trademark: {
        title: "Товарный Знак",
        content: "Проверка и регистрация товарного знака. Защита вашего бренда от копирования."
    },
    iso: {
        title: "ISO 9001 / ISO 22000",
        content: "Внедрение и сертификация систем менеджмента качества по международным стандартам."
    }
};

export default function ServicePage({ params }: { params: { type: string } }) {
    const service = servicesDetails[params.type];

    if (!service) {
        return (
            <div className="pt-32 pb-16 text-center">
                <h1 className="text-2xl font-bold">Услуга не найдена</h1>
            </div>
        )
    }

    return (
        <main className="min-h-screen bg-slate-50">
            <div className="bg-primary pt-32 pb-24 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">{service.title}</h1>
                    <p className="text-xl text-gray-300 max-w-3xl">{service.content}</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 mb-6">Что входит в услугу?</h2>
                        <ul className="space-y-4">
                            {[1, 2, 3, 4].map(i => (
                                <li key={i} className="flex items-start gap-3">
                                    <CheckCircle className="w-6 h-6 text-accent flex-shrink-0" />
                                    <span className="text-slate-700">Анализ документов и продукции экспертом.</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100">
                        <h3 className="text-xl font-bold text-slate-900 mb-4">Получить консультацию</h3>
                        <p className="text-slate-600 mb-6">Оставьте заявку, и мы рассчитаем точную стоимость для вашей продукции.</p>
                        <Link
                            href="/contacts"
                            className="w-full bg-accent hover:bg-accent-hover text-white py-3 rounded-lg font-bold transition-colors block text-center"
                        >
                            Рассчитать стоимость
                        </Link>
                    </div>
                </div>
            </div>
        </main>
    );
}
