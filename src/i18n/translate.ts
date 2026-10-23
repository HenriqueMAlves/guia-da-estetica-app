import { Dictionary } from "./dictionaries/pt";

type Paths<T> = T extends string
  ? never
  : {
      [K in keyof T & string]: T[K] extends string ? K : `${K}.${Paths<T[K]>}`;
    }[keyof T & string];

export type TranslationKey = Paths<Dictionary>;
export type TranslationVariables = Record<string, string | number>;

export function translate(
  dictionary: Dictionary,
  key: TranslationKey,
  variables?: TranslationVariables,
): string {
  const value = key // dashboard.welcome
    .split(".")
    .reduce<unknown>(
      (current, part) =>
        (current as Record<string, unknown> | undefined)?.[part],
      dictionary,
    );

  if (typeof value !== "string") return key;
  if (!variables) return value;

  return value.replace(/\{(\w+)\}/g, (_, name: string) =>
    String(variables[name] ?? `{${name}}`),
  );
}
