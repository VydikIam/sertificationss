"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, CheckCircle } from "lucide-react";

export function Hero({ title, subtitle }: { title?: string, subtitle?: string }) {
    const displayTitle = title || "Интеллектуальная Сертификация и Автоматизация";
    const displaySubtitle = subtitle || "Ваш интеллектуальный партнер в мире сертификации. ИИ-решения для бизнеса, которые экономят время и гарантируют соответствие регламентам.";

    return (
        <section className="relative bg-primary pt-32 pb-16 lg:pt-48 lg:pb-32 overflow-hidden">
            {/* Background Abstract Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
                <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
                            {displayTitle}
                        </h1>
                        <p className="text-lg md:text-xl text-gray-300 max-w-2xl">
                            {displaySubtitle}
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <button
                                onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}
                                className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-full font-semibold text-lg transition-all shadow-lg shadow-accent/25 hover:shadow-accent/40 flex items-center justify-center gap-2 group"
                            >
                                Рассчитать стоимость
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                                onClick={() => document.getElementById('contacts')?.scrollIntoView({ behavior: 'smooth' })}
                                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-8 py-4 rounded-full font-semibold text-lg transition-all backdrop-blur-sm flex items-center justify-center"
                            >
                                Получить консультацию
                            </button>
                        </div>

                        <div className="flex items-center gap-6 text-sm text-gray-400 pt-4">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-accent" />
                                <span>100% Легально</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-accent" />
                                <span>Быстрее на 40%</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-accent/20 border border-white/10 group">
                            <Image
                                src="/hero-image.png"
                                alt="Интеллектуальная сертификация"
                                width={800}
                                height={600}
                                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent pointer-events-none"></div>

                            {/* Floating UI Elements */}
                            <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 animate-pulse-slow">
                                <div className="flex items-center justify-between">
                                    <div className="text-white font-medium">Статус заявки:</div>
                                    <div className="text-accent font-bold">Одобрено ИИ</div>
                                </div>
                                <div className="w-full h-2 bg-white/20 rounded-full mt-3 overflow-hidden">
                                    <div className="h-full bg-accent w-[95%]"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
