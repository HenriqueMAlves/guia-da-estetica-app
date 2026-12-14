"use client";

import Link from "next/link";
import StatusScreen from "@/components/status-screen";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";

export default function NotFoundPage() {
  const { translate } = useI18n();

  return (
    <StatusScreen
      title={translate("errors.notFound.title")}
      description={translate("errors.notFound.description")}
    >
      <Button asChild size="lg">
        <Link href="/dashboard">{translate("errors.home")}</Link>
      </Button>
    </StatusScreen>
  );
}
