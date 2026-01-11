import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { db } from "@/lib/db";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export async function generateMetadata(): Promise<Metadata> {
    const settings = await db.settings.getAll();
    return {
        title: settings.seoTitle || "Alter Sert",
        description: settings.seoDescription || "Интеллектуальная Сертификация",
    };
}

export default async function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    const settings = await db.settings.getAll();

    return (
        <html lang="ru">
            <body className={cn(inter.variable, "bg-background font-sans text-text antialiased")}>
                <Header settings={settings} />
                {children}
                <Footer settings={settings} />
            </body>
        </html>
    );
}
