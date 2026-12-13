"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";

export type SideMenuItem = {
  href: string;
  label: string;
  icon?: ReactNode;
};

type Props = {
  items: SideMenuItem[];
};

export function SideMenu({ items }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { translate } = useI18n();

  return (
    <>
      <Button
        type="button"
        variant="outline"
        size="icon"
        className={cn(
          "fixed left-6 top-6 z-50 transition-opacity duration-1500 ease-in-out",
          open && "pointer-events-none opacity-0",
        )}
        onClick={() => setOpen(true)}
        aria-label={translate("sidebar.open")}
        aria-expanded={open}
      >
        <PanelLeftOpen className="size-4" />
      </Button>

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-64 flex-col gap-6 border-r bg-background p-4 transition-[translate,visibility] duration-400 ease-in-out",
          open ? "visible translate-x-0" : "invisible -translate-x-full",
        )}
      >
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setOpen(false)}
            aria-label={translate("sidebar.close")}
            aria-expanded={open}
          >
            <PanelLeftClose className="size-4" />
          </Button>
          <h2 className="text-lg font-semibold">
            {translate("sidebar.title")}
          </h2>
        </div>

        <nav className="flex flex-col gap-1">
          {items.map((item) => {
            const active = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm text-primary hover:bg-accent hover:text-black",
                  active && "bg-primary font-medium text-primary-foreground",
                )}
              >
                {item.icon}
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
