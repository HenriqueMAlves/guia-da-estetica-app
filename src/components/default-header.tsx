"use client";

import Link from "next/link";
import { ArrowLeft, LogOut } from "lucide-react";
import { logout } from "@/app/dashboard/actions";
import { useI18n } from "@/i18n/locale-provider";
import { PreferencesControls } from "./preferences-control";
import { SideMenu } from "./side-menu";
import { Button } from "./ui/button";

type Props = {
  title: string;
  back?: { href: string; label: string };
};

export default function DefaultHeader({ title, back }: Props) {
  const { translate } = useI18n();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b bg-background/90 px-4 backdrop-blur sm:px-6">
      <SideMenu className="-ml-2 lg:hidden" />
      {back && (
        <Button asChild variant="ghost" size="icon" className="lg:-ml-2">
          <Link href={back.href} aria-label={back.label} title={back.label}>
            <ArrowLeft className="size-5" />
          </Link>
        </Button>
      )}
      <h1 className="min-w-0 flex-1 truncate text-lg font-semibold tracking-tight sm:text-xl">
        {title}
      </h1>

      <PreferencesControls />
      <form action={logout}>
        <Button
          variant="ghost"
          type="submit"
          aria-label={translate("common.logout")}
          title={translate("common.logout")}
          className="max-sm:size-9 max-sm:px-0"
        >
          <LogOut className="size-4" />
          <span className="max-sm:hidden">{translate("common.logout")}</span>
        </Button>
      </form>
    </header>
  );
}
