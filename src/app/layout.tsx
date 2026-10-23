import "./globals.css";
import { Suspense } from "react";
import { Providers } from "@/components/providers";
import { getLocale } from "@/i18n/server";
import type { Locale } from "@/i18n/config";
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html className={cn("font-sans", geist.variable)}>
      <body className="min-h-full flex flex-col">
        <Suspense fallback={null}>
          <LocalizedShell>{children}</LocalizedShell>
        </Suspense>
      </body>
    </html>
  );
}

async function LocalizedShell({ children }: { children: React.ReactNode }) {
  const locale: Locale = await getLocale();

  return <Providers locale={locale}>{children}</Providers>;
}
