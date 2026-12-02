import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import PwaRegister from "@/components/PwaRegister";
import { ReduxProvider } from "@/store/provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Canadá 30 Dias | Planejador de Viagens",
  description: "Planejador e gerenciador financeiro para viagem de 30 dias ao Canadá",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#ff4a4a",
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-950 text-neutral-50 selection:bg-red-500 selection:text-white">
        <ReduxProvider>
          <PwaRegister />
          {children}
        </ReduxProvider>
      </body>
    </html>
  );
}
