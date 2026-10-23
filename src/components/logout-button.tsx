"use client";

import { useI18n } from "@/i18n/locale-provider";

export function LogoutButton() {
  const { translate } = useI18n();
  return <button>{translate("common.logout")}</button>;
}
