"use client";

import { usePathname } from "next/navigation";
import { isActivePath, NAV_ITEMS } from "@/components/nav-items";
import PageShell from "@/components/page-shell";
import { useI18n } from "@/i18n/locale-provider";

export default function Loading() {
  const pathname = usePathname();
  const { translate } = useI18n();
  const item = NAV_ITEMS.find(({ href }) => isActivePath(pathname, href));

  if (!item) return null;

  return (
    <PageShell title={translate(item.label)}>
      <div role="status" className="animate-pulse space-y-6">
        <span className="sr-only">{translate("common.loading")}</span>
        <div className="h-10 w-full max-w-sm rounded-lg bg-muted" />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[0, 1, 2, 3].map((key) => (
            <div key={key} className="h-32 rounded-xl bg-muted" />
          ))}
        </div>
        <div className="h-96 rounded-xl bg-muted" />
      </div>
    </PageShell>
  );
}
