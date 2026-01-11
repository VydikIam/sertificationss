import { FileText, ShieldCheck, PenTool, Tag, Copyright, QrCode, ArrowRight } from "lucide-react";
import Link from "next/link";

const services = [
    {
        title: "Сертификация",
        description: "Оформление сертификатов соответствия ТР ТС и ГОСТ Р.",
        icon: ShieldCheck,
        href: "/services/certification",
    },
    {
        title: "Декларирование",
        description: "Регистрация деклараций о соответствии продукции.",
        icon: FileText,
        href: "/services/declaration",
    },
    {
        title: "Разработка ТУ",
        description: "Разработка и регистрация технических условий.",
        icon: PenTool,
        href: "/services/tu",
    },
    {
        title: "Этикетки",
        description: "Проверка и разработка макетов этикеток по регламентам.",
        icon: Tag,
        href: "/services/labels",
    },
    {
        title: "Товарный знак",
        description: "Регистрация и защита интеллектуальной собственности.",
        icon: Copyright,
        href: "/services/trademark",
    },
    {
        title: "Честный Знак",
        description: "Подключение к системе маркировки и сопровождение.",
        icon: QrCode,
        href: "/services/markirovka",
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Наши Услуги</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Полный спектр услуг по легализации продукции. От разработки документов до получения сертификатов.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <Link
                            key={index}
                            href={service.href}
                            className="group p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-primary/5 transition-all duration-300"
                        >
                            <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors">
                                <service.icon className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-accent transition-colors">
                                {service.title}
                            </h3>
                            <p className="text-gray-600 mb-6">
                                {service.description}
                            </p>
                            <div className="flex items-center text-primary font-medium group-hover:translate-x-2 transition-transform">
                                Подробнее <ArrowRight className="w-4 h-4 ml-2" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
