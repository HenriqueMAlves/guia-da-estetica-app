import "./globals.css";
import { Suspense } from "react";
import { Providers } from "@/components/providers";
import { getLocale } from "@/i18n/server";
import { defaultLocale, type Locale } from "@/i18n/config";
import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "next-themes";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: { default: "Guia da Estética", template: "%s · Guia da Estética" },
  description: "Treino, dieta e medidas em um só lugar.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={defaultLocale}
      className={cn("font-sans", geist.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <Suspense fallback={null}>
            <LocalizedShell>{children}</LocalizedShell>
          </Suspense>
        </ThemeProvider>
      </body>
    </html>
  );
}

async function LocalizedShell({ children }: { children: React.ReactNode }) {
  const locale: Locale = await getLocale();

  return <Providers locale={locale}>{children}</Providers>;
}
