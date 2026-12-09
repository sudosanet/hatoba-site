import { en } from "./en";
import { ja } from "./ja";
import type { Lang, Site } from "./types";

export const sites: Record<Lang, Site> = { en, ja };
/** Same page in a language: "" (home), "privacy/", "support/". */
export const pathFor = (lang: Lang, page = "") => (lang === "en" ? "/" : `/${lang}/`) + page;
export * from "./types";
export * from "./links";
