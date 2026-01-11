import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
    return (
        <main className="min-h-screen bg-white">
            <Header />
            <div className="pt-32 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h1 className="text-4xl font-bold text-gray-900 mb-8">О компании "Альтер Серт"</h1>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    <div className="prose prose-lg text-gray-700">
                        <p>
                            Альтер Серт — это инновационная компания, меняющая подход к сертификации продукции. Мы объединили классическую экспертизу с силой искусственного интеллекта.
                        </p>
                        <h3>Наша миссия</h3>
                        <p>
                            Сделать процесс сертификации прозрачным, быстрым и доступным для каждого предпринимателя.
                        </p>
                        <h3>Ценности</h3>
                        <ul>
                            <li><strong>Технологичность:</strong> Автоматизация рутины.</li>
                            <li><strong>Честность:</strong> Полная прозрачность процессов.</li>
                            <li><strong>Результат:</strong> Гарантия получения документов.</li>
                        </ul>
                    </div>
                    <div className="bg-gray-100 rounded-2xl p-8">
                        {/* Team or Office Image Placeholder */}
                        <div className="h-64 bg-gray-300 rounded-xl mb-4 flex items-center justify-center text-gray-500">
                            [Фото офиса/команды]
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Наши эксперты</h3>
                        <p className="text-gray-600">
                            В нашей команде работают специалисты с опытом более 10 лет, которые следят за всеми изменениями в законодательстве.
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
