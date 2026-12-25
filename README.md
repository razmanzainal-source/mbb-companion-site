# MBB Companion — Public Website (static, BM/EN)

A small static public site for **MBB Companion** (landing + Privacy Policy + Support/FAQ). No backend, no tracking, no external fonts/scripts/CDNs; everything is bundled so it works from any static host or sub-path. It exists to provide the public URLs required for App Store Connect and Google Play.

## Files
```
mbb_public_site/
  index.html      Landing page (hero, features, screenshots, privacy trust, emergency notice, founder note)
  privacy.html    Privacy Policy specific to MBB Companion (BM + EN)
  support.html    Support / FAQ (BM + EN) and contact
  styles.css      Styling (calm blue-purple, large readable type, responsive, print styles)
  site-config.js  ⚠ Config: support e-mail + draft banner
  script.js       Language toggle (BM/EN, remembered in localStorage) + e-mail/draft wiring
  assets/         Logo + 8 WebP app screenshots (generated from real app renders)
```

## Before publishing — mandatory edits
1. Open **`site-config.js`**:
   - replace `email: 'sokongan@mbbcompanion.example'` with a **real, monitored support e-mail**;
   - set `draft: false` to hide the yellow draft banner on all pages.
2. Check **`privacy.html`** effective date and wording (currently 25 December 2026). Update it whenever features/data handling change.
3. Confirm you are allowed to publish the support e-mail and that the screenshots are acceptable (they come from automated app renders of the approved UI; no personal data is shown).

## Test locally
```bash
cd mbb_public_site
python3 -m http.server 8080
# open http://localhost:8080/  (try the English button, privacy.html, support.html)
```

## Host it free (pick ONE)
### Option A — Cloudflare Pages (fast, free HTTPS, no Git needed)
1. Go to <https://dash.cloudflare.com> → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Project name (e.g. `mbb-companion`) → drag the whole `mbb_public_site` folder → **Deploy**.
3. You get `https://<project>.pages.dev/` (you can attach a custom domain later).

### Option B — GitHub Pages
1. Create a new public repository (e.g. `mbb-companion-site`) and upload the **contents** of `mbb_public_site/` to the root of the `main` branch.
2. Repository **Settings → Pages → Build and deployment**: Source = *Deploy from a branch*, Branch = `main` / `(root)` → Save.
3. URL: `https://<username>.github.io/mbb-companion-site/`.

### Option C — Netlify Drop
1. Go to <https://app.netlify.com/drop>, drag the `mbb_public_site` folder, wait for deploy. You get a `https://<name>.netlify.app/` URL (add the folder to Netlify's UI; no build command needed).

After deploying, verify:
- `/` loads and both languages work;
- `/privacy.html` and `/support.html` load over HTTPS;
- the support e-mail link opens the correct address (no `.example` left).

## URLs to enter in App Store Connect
Assuming your deployed base URL is `https://<your-domain>/`:
| App Store Connect field | Value |
|---|---|
| Privacy Policy URL | `https://<your-domain>/privacy.html` |
| Support URL | `https://<your-domain>/support.html` |
| Marketing URL (optional) | `https://<your-domain>/` |
| Support contact e-mail | the real address set in `site-config.js` |

For Google Play (Play Console → Store presence → Main store listing / Privacy policy):
- Privacy policy URL: `https://<your-domain>/privacy.html`
- Website (optional): `https://<your-domain>/`

## Notes
- The site intentionally does **not** claim the app is available on the App Store/Google Play yet. Once published, update the hero availability text in `index.html` and add real store badges/links.
- No cookies, analytics or third-party requests are used; `localStorage` only stores the BM/EN preference.
- Everything is static HTML/CSS/JS — no build step, no npm dependencies.
