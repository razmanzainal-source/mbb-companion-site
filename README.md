# MBB Companion — Public Website & Support Centre (static, BM/EN)

Public static website for **MBB Companion**: landing page, offline-first explanation, 12 bilingual step-by-step tutorials, searchable FAQ/support centre, Privacy Policy and community links. No backend, no cookies, no analytics, no external fonts/scripts/CDNs; everything is bundled so it works on GitHub Pages or any static host.

**Live (draft preview):** https://razmanzainal-source.github.io/mbb-companion-site/

## Pages
| File | Purpose |
|---|---|
| `index.html` | Homepage: hero, 13 audited features, offline-first comparison, screenshots, appreciation for Azwan Zainal / MBB (with non-endorsement note), official MBB links, safety notice |
| `guide.html` | **Guide Centre**: 12 tutorial cards + local search (tutorials + FAQ) |
| `guide-01.html` … `guide-12.html` | Step-by-step tutorials with real screenshots (tap to zoom), troubleshooting, Previous/Next, Back to Guide Centre |
| `support.html` | Support: search, categorised FAQ (10 categories, 35 items) with tutorial links, bug-report template, contact placeholder |
| `privacy.html` | Privacy Policy v1.1 audited against the Build 43 source (local data, optional AI/Telegram/Health, backup, activation, website logs) |
| `styles.css`, `script.js`, `site-config.js` | Styling, language toggle + mobile nav + local search + image lightbox, config |
| `search-index.js` | Generated local search index (53 entries: tutorials, FAQs, pages) |
| `assets/` | Logo + 15 WebP screenshots/graphics copied from approved app captures |

## Generator
Guide pages, Guide Centre, support page and the search index are generated from
`tool/website/content.py` + `tool/website/build_site.py` (in the Flutter project root):

```bash
python3 tool/website/build_site.py
```
Edit `tool/website/content.py` for tutorial/FAQ text and rerun. `index.html` and `privacy.html` are hand-maintained.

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
