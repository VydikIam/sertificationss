import { Cpu, Zap, Award, Clock } from "lucide-react";

const features = [
    {
        name: 'ИИ-Автоматизация',
        description: 'Используем нейросети для анализа документов, что исключает ошибки и ускоряет процесс.',
        icon: Cpu,
    },
    {
        name: 'Скорость',
        description: 'Получение сертификатов и деклараций до 40% быстрее благодаря цифровизации.',
        icon: Zap,
    },
    {
        name: 'Экспертиза',
        description: 'Команда аккредитованных экспертов с опытом работы более 10 лет.',
        icon: Award,
    },
    {
        name: 'Экономия',
        description: 'Оптимизация процессов позволяет нам предлагать лучшие цены на рынке.',
        icon: Clock,
    },
];

export function Features() {
    return (
        <section className="py-24 bg-primary text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Почему Альтер Серт?</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        Мы объединили многолетний опыт экспертов и передовые технологии для вашего спокойствия.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature) => (
                        <div key={feature.name} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                            <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4 text-accent">
                                <feature.icon className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">{feature.name}</h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
