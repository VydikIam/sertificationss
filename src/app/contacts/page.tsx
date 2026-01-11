import { ContactForm } from "@/components/sections/ContactForm";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { db } from "@/lib/db";

export default async function ContactsPage() {
    const settings = await db.settings.getAll();

    return (
        <main className="min-h-screen bg-slate-50">
            <div className="pt-32 pb-16 bg-primary text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl font-bold mb-4">Контакты</h1>
                    <p className="text-xl text-gray-300">Свяжитесь с нами любым удобным способом</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                            <MapPin className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-2">Адрес</h3>
                        <p className="text-slate-600 text-sm">{settings.address}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                            <Phone className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-2">Телефон</h3>
                        <p className="text-slate-600 text-sm">{settings.contactPhone}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                            <Mail className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-2">Email</h3>
                        <p className="text-slate-600 text-sm">{settings.contactEmail}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                        <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-4">
                            <Clock className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-slate-900 mb-2">Режим работы</h3>
                        <p className="text-slate-600 text-sm">Пн-Пт: 9:00 - 18:00</p>
                    </div>
                </div>

                <ContactForm />
            </div>
        </main>
    );
}
