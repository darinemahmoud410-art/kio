import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import Provider from "@/components/layout/AppProviders";
import { RegisterServiceWorker } from "@/components/RegisterServiceWorker";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "KIO",
    description: "AI-powered hiring and evaluation platform",
    appleWebApp: {
        capable: true,
        title: "KIO",
        statusBarStyle: "black-translucent",
    },
    formatDetection: {
        telephone: false,
    },
    icons: {
        icon: "/icons/icon-512.png",
        apple: "/icons/icon-512.png",
        shortcut: "/icons/icon-512.png",
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" suppressHydrationWarning>
            <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
                <RegisterServiceWorker />
                <Provider>{children}</Provider>
                <Toaster richColors position="top-right" />
            </body>
        </html>
    );
}
