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

## ⚠️ Release blocker — support e-mail is still a placeholder
`site-config.js`:
```js
window.MBB_SITE = {
  email: 'sokongan@mbbcompanion.example', // PLACEHOLDER – must be replaced
  draft: true,                             // keep true until the real e-mail is set
};
```
1. Replace `email` with a real, monitored support e-mail.
2. Set `draft: false` to hide the yellow draft banner on every page.
3. Do **not** remove the banner before the e-mail is verified. See `docs/website/MBB_WEBSITE_DEPLOYMENT_REPORT.md`.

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
