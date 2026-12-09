# hatoba-site

The website for [Hatoba](https://github.com/sudosanet/hatoba): https://hatoba.sudosan.net. Astro (static) on Cloudflare Workers Static Assets, in English and Japanese.
It has the home page, the privacy policy (`/privacy/`) and support (`/support/`), which the App Store listing links to.

## Run locally

```sh
pnpm install
pnpm preview   # astro build + wrangler dev on http://localhost:8787
```

- Text lives in `src/content/{en,ja}.ts`. After changing text, rerun `FONT_DIR=<folder with DotGothic16-Regular.ttf> sh scripts/fonts.sh` (subsets DotGothic16, OFL; needs
  `python3 -m venv .venv && .venv/bin/pip install fonttools brotli`).
- Pixel art (`public/img/{ground,confetti,ren,mio,aki,cat}.png`) comes from the Hatoba sample game's tools (CC0): `python3 scripts/art.py <hatoba repo>`.
- Screenshots in `src/assets/shots/` are of Hatoba and its sample game.

## Deploy

Pushing to `main` deploys through Cloudflare Workers Builds (build command `pnpm build`, deploy command `pnpm exec wrangler deploy`).
By hand: `pnpm run deploy`.

## License

[Apache License 2.0](LICENSE). DotGothic16 is under the SIL Open Font License ([public/fonts/OFL.txt](public/fonts/OFL.txt)).
