"use client";

import { locales, localeLabels, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/locale-provider";

export function LanguageSwitcher() {
  const { locale, setLocale, translate } = useI18n();

  return (
    <div
      role="group"
      aria-label={translate("language.label")}
      className="flex gap-1"
    >
      {locales.map((option: Locale) => (
        <button
          key={option}
          type="button"
          onClick={() => setLocale(option)}
          aria-pressed={locale === option}
          className={
            locale === option
              ? "rounded bg-black px-2 py-1 text-white"
              : "rounded border px-2 py-1"
          }
        >
          {localeLabels[option]}
        </button>
      ))}
    </div>
  );
}
