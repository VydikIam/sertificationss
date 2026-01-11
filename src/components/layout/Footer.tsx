import Link from "next/link";

export function Footer({ settings }: { settings?: any }) {
    const siteName = settings?.siteName || "Альтер Серт";
    const address = settings?.address || "Москва, ул. Примерная, 10";
    const phone = settings?.contactPhone || "+7 (495) 000-00-00";
    const email = settings?.contactEmail || "info@altersert.ru";

    return (
        <footer className="bg-primary text-gray-300">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <img src="/logo.png" alt="Logo" className="w-6 h-6 rounded bg-white object-contain" />
                            {siteName}
                        </h3>
                        <p className="text-sm text-gray-400">
                            Ваш интеллектуальный партнер в мире сертификации. Автоматизация, экспертиза и полное соответствие регламентам.
                        </p>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Услуги</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/services/certification" className="hover:text-accent transition-colors">Сертификация ТР ТС</Link></li>
                            <li><Link href="/services/iso" className="hover:text-accent transition-colors">ISO 9001</Link></li>
                            <li><Link href="/services/tu" className="hover:text-accent transition-colors">Разработка ТУ</Link></li>
                            <li><Link href="/services/markirovka" className="hover:text-accent transition-colors">Честный Знак</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Компания</h4>
                        <ul className="space-y-2 text-sm">
                            <li><Link href="/about" className="hover:text-accent transition-colors">О нас</Link></li>
                            <li><Link href="/blog" className="hover:text-accent transition-colors">Блог</Link></li>
                            <li><Link href="/contacts" className="hover:text-accent transition-colors">Контакты</Link></li>
                            <li><Link href="/admin" className="hover:text-accent transition-colors">Вход для сотрудников</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="text-white font-semibold mb-4">Контакты</h4>
                        <ul className="space-y-2 text-sm">
                            <li>{address}</li>
                            <li>{phone}</li>
                            <li>{email}</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border-t border-gray-800 pt-8 flex justify-between text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Альтер Серт. Все права защищены.</p>
                    <p>Разработано с использованием AI</p>
                </div>
            </div>
        </footer>
    );
}
