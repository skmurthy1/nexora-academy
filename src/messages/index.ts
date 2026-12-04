import { en, type Messages } from "./en";
import { kn } from "./kn";

const dictionaries: Record<string, Messages> = { en, kn };

export function getMessages(locale: string): Messages {
  return dictionaries[locale] ?? en;
}

export type { Messages };
