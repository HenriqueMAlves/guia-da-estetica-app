"use client";

import { locales, localeLabels, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/locale-provider";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export function LanguageSwitcher() {
  const { locale, setLocale, translate } = useI18n();

  return (
    <Select
      value={locale}
      onValueChange={(value) => setLocale(value as Locale)}
    >
      <SelectTrigger
        size="sm"
        aria-label={translate("language.label")}
        className="w-18"
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        position="popper"
        className="min-w-[var(--radix-select-trigger-width)]"
      >
        {locales.map((option: Locale) => (
          <SelectItem key={option} value={option}>
            {localeLabels[option]}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
