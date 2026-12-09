export const LANGS = ["en", "ja"] as const;
export type Lang = (typeof LANGS)[number];

/** Screenshot keys: src/assets/shots/<key>.png */
export type Shot = string;
export type Sprite = "ren" | "mio" | "aki" | "cat";
export type Section = { h: string; p: string[] };

export type Site = {
  lang: Lang;
  meta: { title: string; description: string };
  ui: { skip: string; otherLang: string; home: string; features: string; privacy: string; support: string; soon: string; source: string; original: string; translated: string; back: string };
  home: {
    hero: { title: [string, string]; sub: string; shot: Shot; alt: string };
    featuresTitle: string;
    features: { sprite: Sprite; name: string; text: string; shots: Shot[]; alts: string[] }[];
    tech: { h: string; lead: string; groups: { h: string; items: Section[] }[] };
    games: { h: string; lead: string; engines: { name: string; p: string }[]; packs: Section; no: Section; note: string };
    requirements: { h: string; p: string };
  };
  privacy: { title: string; updated: string; lead: string; sections: Section[] };
  support: { title: string; lead: string; contact: Section & { button: string }; faqTitle: string; faq: { q: string; a: string[] }[] };
  notFound: { title: string; text: string };
  footer: { license: string; plamo: string };
};
