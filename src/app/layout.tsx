import "./globals.css";
import { Suspense } from "react";
import { Providers } from "@/components/providers";
import { getLocale } from "@/i18n/server";
import type { Locale } from "@/i18n/config";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "next-themes";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={cn("font-sans", geist.variable)} suppressHydrationWarning>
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
