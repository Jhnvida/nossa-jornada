import { Providers } from "@/components/providers/Providers";
import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
    variable: "--font-inter",
    subsets: ["latin"],
    weight: ["400", "500", "600"],
});

const outfit = Outfit({
    variable: "--font-outfit",
    subsets: ["latin"],
    weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
    title: "A Nossa Jornada",
    description: "A Nossa Jornada — Momentos especiais, receitas e planos compartilhados.",
    manifest: "/site.webmanifest",
    icons: {
        icon: [
            { url: "/favicon.ico" },
            { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
            { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        ],
        apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    },
};

export const viewport: Viewport = {
    themeColor: "#fafafa",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="pt-BR" className={`${inter.variable} ${outfit.variable}`}>
            <body className="min-h-screen bg-bg font-sans text-text antialiased">
                <Providers>
                    <div className="flex min-h-screen flex-col">{children}</div>
                </Providers>
            </body>
        </html>
    );
}
