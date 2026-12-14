"use client";

import { ComponentProps, ReactNode } from "react";
import { useI18n } from "@/i18n/locale-provider";
import Brand from "./brand";
import DefaultHeader from "./default-header";
import SideNav from "./side-nav";

type Props = ComponentProps<typeof DefaultHeader> & { children: ReactNode };

export default function PageShell({ children, ...header }: Props) {
  const { translate } = useI18n();

  return (
    <div className="flex min-h-dvh">
      <a
        href="#content"
        className="fixed top-3 left-3 z-50 -translate-y-20 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:translate-y-0"
      >
        {translate("common.skipToContent")}
      </a>

      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r bg-sidebar text-sidebar-foreground lg:flex">
        <div className="flex h-16 items-center border-b px-5">
          <Brand />
        </div>
        <SideNav />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <DefaultHeader {...header} />
        <main
          id="content"
          tabIndex={-1}
          className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-4 outline-none sm:p-6"
        >
          {children}
        </main>
      </div>
    </div>
  );
}
