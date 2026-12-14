"use client";

import Link from "next/link";
import StatusScreen from "@/components/status-screen";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/i18n/locale-provider";

export default function ErrorPage({ retry }: { retry: () => void }) {
  const { translate } = useI18n();

  return (
    <StatusScreen
      title={translate("errors.unexpected.title")}
      description={translate("errors.unexpected.description")}
    >
      <Button size="lg" onClick={() => retry()}>
        {translate("errors.unexpected.retry")}
      </Button>
      <Button asChild size="lg" variant="outline">
        <Link href="/dashboard">{translate("errors.home")}</Link>
      </Button>
    </StatusScreen>
  );
}
