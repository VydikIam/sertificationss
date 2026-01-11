"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navigation = [
    { name: "Услуги", href: "#services" },
    { name: "О нас", href: "/about" },
    { name: "Блог", href: "/blog" },
    { name: "Контакты", href: "/contacts" },
];

export function Header({ settings }: { settings?: any }) {
    const siteName = settings?.siteName || "Альтер Серт";
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const isHome = pathname === "/";

    const scrollToContacts = (e: React.MouseEvent) => {
        e.preventDefault();
        const element = document.getElementById('contacts');
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        } else {
            window.location.href = '/#contacts';
        }
    };

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-primary/95 backdrop-blur-md border-b border-primary-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <Link href="/" className="text-2xl font-bold text-white tracking-wider flex items-center gap-3">
                            <img src="/logo.png" alt="Logo" className="w-8 h-8 rounded-lg object-contain bg-white" />
                            {siteName}
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            {navigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="text-gray-300 hover:text-accent transition-colors px-3 py-2 rounded-md text-sm font-medium"
                                >
                                    {item.name}
                                </Link>
                            ))}
                            <button
                                onClick={scrollToContacts}
                                className="bg-accent hover:bg-accent-hover text-white px-5 py-2 rounded-full text-sm font-medium transition-colors shadow-lg shadow-accent/20"
                            >
                                Консультация
                            </button>
                        </div>
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-primary-light focus:outline-none"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>
            {/* Mobile menu */}
            {isOpen && (
                <div className="md:hidden bg-primary border-b border-primary-light">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-gray-300 hover:text-accent block px-3 py-2 rounded-md text-base font-medium"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.name}
                            </Link>
                        ))}
                        <button
                            onClick={(e) => {
                                setIsOpen(false);
                                scrollToContacts(e);
                            }}
                            className="w-full text-left bg-accent hover:bg-accent-hover text-white block px-3 py-2 rounded-md text-base font-medium"
                        >
                            Консультация
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}
