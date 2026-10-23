// src/i18n/server.ts
import { cookies } from "next/headers";
import { LOCALE_COOKIE, defaultLocale, isLocale, type Locale } from "./config";
import { dictionaries } from "./dictionaries";
import {
  translate,
  type TranslationKey,
  type TranslationVariables,
} from "./translate";

export async function getLocale(): Promise<Locale> {
  const value = (await cookies()).get(LOCALE_COOKIE)?.value;
  return isLocale(value) ? value : defaultLocale;
}

export async function getTranslations() {
  const locale = await getLocale();
  const dictionary = dictionaries[locale];

  return {
    locale,
    translate: (key: TranslationKey, variables?: TranslationVariables) =>
      translate(dictionary, key, variables),
  };
}
