import type { Site } from "./types";
import { MIN_OS, MODEL_RELEASES } from "./links";

export const en: Site = {
  lang: "en",
  meta: {
    title: "Hatoba — Play Windows HTML5 games on your Mac",
    description: "Hatoba plays HTML5 games made for Windows (RPG Maker MV and MZ, TyranoScript) on your Mac. Just open the game folder. It can also translate the game's text, right on your Mac.",
  },
  ui: {
    skip: "Skip to content",
    otherLang: "日本語",
    home: "Home",
    features: "Features",
    privacy: "Privacy",
    support: "Support",
    soon: "Coming soon to the Mac App Store",
    source: "View the source on GitHub",
    original: "Original",
    translated: "Translated",
    back: "Back to home",
  },
  home: {
    hero: {
      title: ["Windows games,", "right on your Mac."],
      sub: "Hatoba plays HTML5 games made for Windows. Just open the game folder.",
      shot: "rpg-en",
      alt: "An RPG map where Mio asks, “Where do you want to go first?”",
    },
    featuresTitle: "Features",
    features: [
      {
        sprite: "mio",
        name: "Just open and play",
        text: "Drop a game folder on the window, or choose it with Open. Games packed into a single exe open as they are.",
        shots: ["welcome-en"],
        alts: ["Hatoba’s first window, where you drop a game folder"],
      },
      {
        sprite: "aki",
        name: "Translated on your Mac",
        text: "Hatoba translates the game’s text on your Mac alone and never sends it anywhere. Download the translation model once from Settings.",
        shots: ["rpg-ja", "rpg-ja-to-en"],
        alts: ["The original conversation in Japanese", "The same conversation translated into English"],
      },
      {
        sprite: "ren",
        name: "Sharp at any size",
        text: "Pixel art stays crisp when you make the window bigger. Choose Bilinear, Nearest Neighbor or Integer Scaling.",
        shots: ["settings-display-en"],
        alts: ["Display settings for choosing how to scale"],
      },
      {
        sprite: "cat",
        name: "Safe to play",
        text: "Unless you allow it, games can’t go online or change their folder. Even when you allow changes, Hatoba backs up each file first.",
        shots: ["settings-safety-en"],
        alts: ["Settings for network access and file rewriting"],
      },
    ],
    games: {
      h: "Games you can play",
      lead: "Hatoba plays games released for Windows that are made with these engines.",
      engines: [
        { name: "RPG Maker MV", p: "Open the folder exported for Windows (the one with the www folder and Game.exe)." },
        { name: "RPG Maker MZ", p: "Open the folder exported for Windows." },
        { name: "TyranoScript", p: "Both the Electron build (with resources/app.asar) and the NW.js build open." },
      ],
      packs: {
        h: "Games packed into a single exe",
        p: [
          "Games made with the engines above also open when they’re packed into one exe in these ways:",
          "a zip (package.nw) appended to the exe, or an exe packed with Enigma Virtual Box.",
        ],
      },
      no: {
        h: "Games that won’t play",
        p: [
          "Games made with other engines (RPG Maker 2000, 2003, XP, VX and VX Ace, WOLF RPG Editor, Unity and others) don’t open. Hatoba says it can’t find a game.",
          "Plugins that use Windows DLLs and online features don’t work.",
        ],
      },
      note: "Product names are trademarks or registered trademarks of their owners. Hatoba is an independent app, not affiliated with their developers.",
    },
    requirements: { h: "Requirements", p: `A Mac with Apple silicon and ${MIN_OS} or later.` },
  },
  privacy: {
    title: "Privacy Policy",
    updated: "December 10, 2026",
    lead: "Hatoba doesn’t collect your information. This page explains what data Hatoba and this site handle.",
    sections: [
      {
        h: "What we collect",
        p: [
          "Hatoba collects no personal information and no usage statistics. It contains no analytics, ads or tracking.",
          "It never sends data to the developer’s servers.",
        ],
      },
      {
        h: "Translation",
        p: [
          "All translation of game text happens on your Mac. Text and images are never sent over the internet.",
          `Only when you download the translation model, Hatoba fetches files from GitHub (${MODEL_RELEASES}). As with any connection, GitHub receives your IP address and similar details, which GitHub handles under its privacy statement.`,
        ],
      },
      {
        h: "Games going online",
        p: [
          "By default, games can’t connect to the internet.",
          "If you turn on Allow Network Access in Settings, games can talk to the internet themselves. What they send is up to each game.",
        ],
      },
      {
        h: "Data on your Mac",
        p: [
          "Saves go in the game’s folder. Settings, the translation cache, the upscaling cache and backups stay in Hatoba’s container. Screenshots go to the Hatoba folder in Pictures.",
          "All of it stays on your Mac. Hatoba never sends it anywhere.",
        ],
      },
      {
        h: "This website",
        p: ["This site is served by Cloudflare. It uses no analytics and no cookies. Cloudflare may process connection logs to deliver it."],
      },
      {
        h: "Changes and contact",
        p: [
          "If this policy changes, we’ll update this page and the date above.",
          "For questions, open a GitHub issue as described on the Support page.",
        ],
      },
    ],
  },
  support: {
    title: "Support",
    lead: "If something doesn’t work, or you have an idea, let us know.",
    contact: {
      h: "Contact",
      p: [
        "We take questions and reports on GitHub Issues. You need a GitHub account.",
        "Please don’t attach game files. The game’s name and where you got it are enough.",
      ],
      button: "Open an issue",
    },
    faqTitle: "FAQ",
    faq: [
      {
        q: "Which games can I play?",
        a: [
          "Games released for Windows that are made with RPG Maker MV, RPG Maker MZ or TyranoScript. Open the game folder, or a game packed into a single exe.",
          "See “Games you can play” on the home page for details. If one of these games doesn’t work, please tell us in an issue.",
        ],
      },
      {
        q: "How do I use translation?",
        a: [
          "In Settings (⌘,) > Translation, download the translation model (about 430 MB) and turn on Translate Games. Games you open next are translated.",
          "Before the download, you’re asked to agree to the PLaMo Community License.",
        ],
      },
      {
        q: "How do I remove the translation model?",
        a: ["Use Delete… in Settings > Translation. Translations already made stay, and you can download the model again later."],
      },
      {
        q: "Where are my saves?",
        a: ["In the game’s folder, as on Windows. Choose Show Save Folder in Finder from the game’s menu to open it."],
      },
      {
        q: "I want to play a game that goes online.",
        a: ["Turn on Allow Network Access in Settings > Network & Files. It applies to every game, so turn it on only for games you trust."],
      },
      {
        q: "A game fails to update its own files.",
        a: ["Turn on Allow File Rewriting in Settings > Network & Files. Hatoba backs up each file before it changes. It takes effect for the next game you open."],
      },
      {
        q: "What should I write in an issue?",
        a: ["Your macOS and Hatoba versions, the game’s name and where you got it, and what you did and what happened. A screenshot helps a lot."],
      },
    ],
  },
  notFound: { title: "Nothing is here.", text: "We couldn’t find that page." },
  footer: { license: "Released under the Apache License 2.0.", plamo: "Built with PLaMo" },
};
