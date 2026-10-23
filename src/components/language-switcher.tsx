"use client";

import { locales, localeLabels, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/locale-provider";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const { locale, setLocale, translate } = useI18n();

  return (
    <div
      role="group"
      aria-label={translate("language.label")}
      className="flex gap-1"
    >
      {locales.map((option: Locale) => (
        <Button
          key={option}
          type="button"
          size="sm"
          variant={locale === option ? "default" : "outline"}
          onClick={() => setLocale(option)}
          aria-pressed={locale === option}
        >
          {localeLabels[option]}
        </Button>
      ))}
    </div>
  );
}
