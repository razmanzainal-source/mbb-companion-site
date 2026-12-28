# MBB Companion — Public Website & Support Centre (static, BM/EN) — V2 Premium Redesign

Public static website for **MBB Companion**. **V2 (25 Dec 2026):** premium visual redesign following the owner-approved homepage mockup (`docs/website/design-reference/mbb-homepage-mockup.png`) — cinematic dynamic scenic hero with overlapping phones, asymmetric Bento grid, editorial product showcase, deep-navy privacy section, tutorial showcase, scenic appreciation and deep-navy footer. No backend, no cookies, no analytics, no external fonts/CDNs; the Plus Jakarta Sans variable font (OFL) is self-hosted.

**Live:** https://razmanzainal-source.github.io/mbb-companion-site/
**V2 deployed commit:** `fb4729b` (V2 baseline checkpoint `3728a18`)

## V2 pages
| File | Purpose |
|---|---|
| `index.html` | **V2 homepage**: 7 sections matching the approved mockup — minimal header, cinematic hero (4 time-of-day scenes + 2 overlapping phones), asymmetric Bento (Food Scanner, tall Tanya MBB lavender chat card, wide Temani Saya scenic, Diari, Perjalanan, Aktiviti & Tidur, **Resipi MBB**, **Senarai Beli-belah**) + “Terokai semua ciri”, product showcase (Diary + Temani phones), navy privacy section, 3 tutorial cards, scenic MBB appreciation + community links, navy footer. |
| `features.html` | All **15 audited features** (Build 52) + full offline-first comparison table, API/third-party notes (moved off the homepage to keep it visual). New: `#resipi` (Resipi MBB) and `#shopping-list` (Senarai Beli-belah) cards with screenshots. Anchor `#offline` preserved there; `index.html#offline` remains a valid anchor to the privacy section. |
| `guide.html`, `guide-01.html` … `guide-12.html` | Guide Centre (search) and 12 bilingual step-by-step tutorials (84 steps, 31 troubleshooting Q&A); inherit the V2 identity/header/footer. |
| `support.html` | 35 FAQs in 10 categories, local search, bug-report template, support e-mail `razman.zainal@gmail.com`. |
| `privacy.html` | Privacy Policy v1.1 audited against Build 43; V2 identity/header/footer. |
| `styles.css` | Legacy base + guide/support components (still loaded first). |
| `styles-v2.css` | **V2 design system**: colour/typography/spacing/radius/motion tokens, header, hero, phone frame, Bento, showcase, privacy, tutorials, appreciation, footer, responsive rules, reduced-motion/print, secondary-page overrides. |
| `script.js` | BM/EN toggle (persisted), mobile nav, local search, lightbox zoom, e-mail/draft wiring, **dynamic time-based hero scenes** (05–10:59 morning, 11–16:59 daytime, 17–19:59 evening, 20–04:59 night; re-checked every 60s; `?scene=morning|daytime|evening|night` QA override), gentle scroll reveal (hidden only when JS active; reduced-motion aware). |
| `assets/fonts/` | Self-hosted Plus Jakarta Sans variable Latin woff2 (~27 KB) + OFL license. |
| `assets/scenes/` | `sunrise/daytime/sunset/night.webp` from the app's approved scenic backgrounds; `temani.webp` (forest visualisation), `showcase.webp` (morning visualisation). |
| `assets/screenshots2/` | **Owner-provided dark-theme captures (26 Dec 2026):** `today_dark.webp` (Hari Ini), `food_dark.webp` (Makanan), `diary_dark.webp` (Diari Harian), `tanya_dark.webp` (Tanya MBB), `meal_card.webp` (4:5 meal share card). Existing: `journey_demo.webp`, `journey_mini.webp`, `diary_mini.webp`, `diary_card.webp`, `journey_card.webp`; licensed food photo `nasi_lemak.webp` (Wikimedia Commons CC0, see Asset Inventory); plus `assets/screenshots/` set (V1 + guide screenshots; `today.webp`, `food.webp` and `ask.webp` were refreshed on 26 Dec 2026 with the same dark-theme captures). |
| `assets/logo-96.png` | Optimised logo used for header/footer/favicon (replaces 263 KB source PNG). |

## Generator
Guide pages, Guide Centre, support page and the search index are generated from
`tool/website/content.py` + `tool/website/build_site.py` (in the Flutter project root). `index.html`, `features.html`, `privacy.html`, `styles-v2.css`, `script.js` and `site-config.js` are hand-maintained:

```bash
python3 tool/website/build_site.py
```
Edit `tool/website/content.py` for tutorial/FAQ text and rerun. `index.html` and `privacy.html` are hand-maintained.

## Screenshot update — 26 December 2026 (owner-provided dark theme)

The owner supplied five new dark-theme app captures; they replace the older light-theme homepage screenshots:

| Owner image | Web asset | Used on |
|---|---|---|
| Hari Ini (`Hai, Razman Zainal`, Advanced) | `assets/screenshots2/today_dark.webp` (589×1280) | Homepage hero left phone — also replaces `assets/screenshots/today.webp` (guide-02, guide-08) |
| Makanan (762 kcal, Nasi Kandar, lactose warning) | `assets/screenshots2/food_dark.webp` (589×1280) | Homepage hero right phone + AI Food Scanner mini phone — also replaces `assets/screenshots/food.webp` (guide-03, guide-10) |
| Meal share card (4:5, `Nasi Kandar 762 kcal`) | `assets/screenshots2/meal_card.webp` (1024×1280) | New floating `.v2-share-card` in the product showcase |
| Diari Harian (timeline, meal photo, intolerance/symptom-trigger flags) | `assets/screenshots2/diary_dark.webp` (589×1280) | Homepage Diari Harian bento card + product showcase back phone |
| Tanya MBB (chat with `Rujukan MBB` citations) | `assets/screenshots2/tanya_dark.webp` (589×1280) | Product showcase front phone — also replaces `assets/screenshots/ask.webp` (guide-04) |

- Old `today_demo.webp` and `diary_demo.webp` were removed (no longer referenced). Homepage no longer uses `assets/screenshots/temani_chat.webp` (still used by guide-09).
- `styles-v2.css?v=2` adds the responsive `.v2-share-card` layout (desktop ≥1121 px, 1120/980/720 breakpoints).
- Original owner JPEGs + WebP conversion sources are archived outside the deployed site at `docs/website/v2/owner-update-20261226/`.
- Update report/QA: `docs/website/v2/MBB_WEBSITE_V2_SCREENSHOT_UPDATE_20261226.md`.

## Screenshot & feature update — 28 December 2026 (Resipi MBB + Senarai Beli-belah)

New dark-theme captures taken from the real app on a fresh iPhone 17e / iOS 27.0 simulator (BM locale, Build 52 code + hidden add-to-cart buttons), 589×1280 WebP:

| Web asset | Screen | Used on |
|---|---|---|
| `assets/screenshots2/recipes_dark.webp` | Resipi MBB list (photo cards, kcal/serving, search/category) | Archive + available for future use |
| `assets/screenshots2/recipe_detail_dark.webp` | Resipi MBB detail (hero photo, estimated nutrition, ingredients, “Log ke Makanan · 253 kcal” CTA) | Homepage “Resipi MBB” Bento card + Features #14 |
| `assets/screenshots2/recipe_log_dark.webp` | Log ke Makanan sheet (meal time + ½/1/2 servings) | Archive + available for future use |
| `assets/screenshots2/shopping_add_dark.webp` | Senarai Beli-belah — add item sheet (name, quantity, note) | Features #15 |
| `assets/screenshots2/shopping_list_dark.webp` | Senarai Beli-belah list (tick, quantity, notes, Salin / Kongsi senarai) | Homepage “Senarai Beli-belah” Bento card |

- `index.html`: Bento row 4 adds **Resipi MBB** and **Senarai Beli-belah** cards (links to `features.html#resipi` / `#shopping-list`); meta description updated.
- `features.html`: now **15 features** (Build 52) — new #14 Resipi MBB (11 offline photo recipes → Log ke Makanan) and #15 Senarai Beli-belah (private offline checklist, copy/share text; not a cart/order); #11 Produk MBB updated with bundled offline snapshot (25 products with photos) and explicit “no in-app cart/order/payment”; offline comparison table updated.
- `styles-v2.css?v=3`: `.v2-recipes` / `.v2-shopping` Bento cards, `.feature-shot` screenshots, responsive rules (desktop 2-up row 4; tablet 2-up half row; mobile full card with small phone shot). Cache-busting bumped to `v=3` on all pages.
- Original OS screenshots (1170×2532) archived outside the deployed site at `docs/website/v2/owner-update-20261228/`.
- Note: the in-app “Tambah ke Senarai Beli-belah” buttons on product cards/detail were hidden per owner request (to avoid any “add to cart” impression); the shopping list is a manual private checklist reachable from Tetapan → Senarai Beli-belah and the Products AppBar checklist icon.

## Support e-mail & draft state (updated 25 December 2026)
`site-config.js` now contains the **owner-verified support e-mail**:
```js
window.MBB_SITE = {
  email: 'razman.zainal@gmail.com',
  draft: false, // draft banner removed after the owner supplied the verified e-mail
};
```
The yellow draft banner is hidden/off. All `.js-email` links across the site show `razman.zainal@gmail.com` with `mailto:`. If the e-mail ever changes, update `site-config.js` (and bump the `?v=` query on `site-config.js` includes in the HTML pages if needed for browser cache).

## Test locally
```bash
cd mbb_public_site
python3 -m http.server 8123
# http://localhost:8123/  (BM/EN toggle, search "API key", "Telegram", "backup", "tidur", zoom images)
```

## Deploy to GitHub Pages (existing hosting, existing URLs preserved)
The live site is served from the separate repository `razmanzainal-source/mbb-companion-site` (branch `main`, root `/`):

```bash
# from the Flutter project root, after regenerating and testing
rm -rf /tmp/mbb-site-deploy && mkdir -p /tmp/mbb-site-deploy
cp -R mbb_public_site/. /tmp/mbb-site-deploy/
cd /tmp/mbb-site-deploy
git init -b main && git add -A && git commit -m "MBB Companion public site update"
git remote add origin https://github.com/razmanzainal-source/mbb-companion-site.git
git push -f origin main
```
Existing URLs remain valid: `/index.html`, `/privacy.html`, `/support.html`; new: `/guide.html`, `/guide-01.html` … `/guide-12.html`, `/search-index.js`.

## Notes
- External links (MBB Shop, TikTok, Linktree, Google AI Studio, Telegram BotFather docs) were verified reachable on 25 December 2026; see the QA reports in `docs/website/`.
- Store download buttons are intentionally **not** shown until public App Store / Google Play listings exist.
- No cookies or analytics. `localStorage` stores only the BM/EN preference; search runs in the browser.
- Cached assets use `?v=3` query strings to avoid stale CSS/JS after deployment.
