import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Features } from "@/components/sections/Features";
import { ContactForm } from "@/components/sections/ContactForm";
import { db } from "@/lib/db";

export default async function Home() {
    const settings = await db.settings.getAll();

    return (
        <main className="min-h-screen bg-background">
            <Hero
                title={settings.heroTitle}
                subtitle={settings.heroSubtitle}
            />
            <Services />
            <Features />

            {/* How it works simple section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-900 mb-16">Как мы работаем</h2>
                    <div className="flex flex-col md:flex-row justify-between items-start gap-8 relative">
                        <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-200 -z-10"></div>

                        {[
                            { step: "01", title: "Заявка", desc: "Вы оставляете заявку на сайте или по телефону." },
                            { step: "02", title: "Анализ", desc: "Наш ИИ и эксперты анализируют вашу продукцию." },
                            { step: "03", title: "Документы", desc: "Мы готовим полный пакет документов." },
                            { step: "04", title: "Результат", desc: "Вы получаете готовый сертификат." }
                        ].map((item, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center bg-white p-4">
                                <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center text-3xl font-bold mb-6 border-8 border-white shadow-lg">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-gray-500 max-w-xs">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <ContactForm />
        </main>
    );
}
