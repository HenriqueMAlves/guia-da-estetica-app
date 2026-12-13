"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Dialog as DialogPrimitive } from "radix-ui";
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
  const pathname = usePathname();
  const { translate } = useI18n();

  return (
    <DialogPrimitive.Root>
      <DialogPrimitive.Trigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="fixed left-6 top-6 z-40"
          aria-label={translate("sidebar.open")}
        >
          <PanelLeftOpen className="size-4" />
        </Button>
      </DialogPrimitive.Trigger>

      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs duration-300 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />

        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col rounded-r-2xl border-r border-primary/25 bg-card text-card-foreground shadow-2xl outline-none duration-300 ease-out data-[state=open]:animate-in data-[state=open]:slide-in-from-left data-[state=closed]:animate-out data-[state=closed]:slide-out-to-left"
        >
          <div className="flex items-center justify-between gap-2 border-b border-primary/25 px-5 py-4">
            <DialogPrimitive.Title className="truncate text-lg font-semibold tracking-tight">
              {translate("sidebar.title")}
            </DialogPrimitive.Title>
            <DialogPrimitive.Close
              aria-label={translate("sidebar.close")}
              className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-md transition-colors outline-none hover:bg-primary/15 focus-visible:ring-2 focus-visible:ring-ring"
            >
              <PanelLeftClose className="size-4" />
            </DialogPrimitive.Close>
          </div>

          <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
            {items.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(`${item.href}/`);

              return (
                <DialogPrimitive.Close key={item.href} asChild>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors outline-none hover:bg-primary/10 focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-5 [&_svg]:shrink-0 [&_svg]:text-primary",
                      active &&
                        "bg-primary/20 font-semibold before:absolute before:inset-y-2 before:left-0 before:w-1 before:rounded-full before:bg-primary hover:bg-primary/20",
                    )}
                  >
                    {item.icon}
                    {item.label}
                  </Link>
                </DialogPrimitive.Close>
              );
            })}
          </nav>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
