# Janmejay Pratap Singh — Video Editing & Motion Portfolio

Standalone Light-Studio video portfolio (`index.html` + `styles.css` + `app.js` + `assets/`), matching the exact visual system of [janmejaypratapsingh.pages.dev](https://janmejaypratapsingh.pages.dev/).

## Included Sections
1. **Commercial & Creator Edits (Anonymized)** — Motion Data, Hype Glow Cutout, Moody Editorial, Travel & Moto Cinema.
2. **Animated Storytelling & Organic Growth Proof** — 30/40/30 mixed-media storytelling series (`45.6K` / `40.1K` / `19K` / `18.6K` views from `450` followers) with live grid proof lightbox.
3. **YouTube Long-Form & Craft Pipeline** — `16:9` preview excerpt + 6-step workflow breakdown.
4. **Transparent Packages & Rates** — Interactive calculator (`10 / 15 / 20` videos, Standard vs. Mixed 40% Premium, Social Media Handling add-on `+₹2,500/mo`, YouTube long-form `₹2,000–₹3,000`, `50% upfront / 50% on delivery`).

## Automatic Daily Live Stats Sync (`1:00 PM IST`)
All displayed follower/view metrics automatically hydrate from **`stats.json`**.

1. **YouTube (100% Cloud Automatic via official YouTube Data API v3):**
   - Push this folder to GitHub → **Settings → Secrets and variables → Actions → New repository secret**:
     - `YOUTUBE_API_KEY`: free YouTube Data API v3 key from Google Cloud Console.
   - `.github/workflows/update-stats.yml` runs daily at **`1:00 PM IST` (`07:30 UTC`)**, updates `stats.json` only when counts change, and pushes → Cloudflare Pages auto-redeploys.
2. **Instagram (Optional Official Cloud Sync):**
   - Requires a Business/Creator IG account linked to a Meta app. Add `IG_ACCESS_TOKEN` and `IG_USER_ID` as GitHub Secrets — the same daily workflow picks them up automatically.
3. **Without any API keys:** The workflow exits cleanly with zero errors, and you can manually edit `stats.json` (or refresh proof screenshots) anytime.

## Deploy to Cloudflare Pages (Zero Build Step)
1. Push this folder to a new GitHub repo (e.g. `video-portfolio`) **or** upload directly via Cloudflare Pages → **Direct Upload**.
2. Build settings: **Framework preset:** `None` · **Build command:** *(blank)* · **Output directory:** `/`.
3. Every video & image file is kept under Cloudflare Pages' `25 MB` static-file limit.
4. Once live, copy your `https://<project>.pages.dev` URL into `profile.links.videoPortfolio` inside `D:\BTECH\GODSPEED\PORTFOLIO\src\data\profile.ts`.
