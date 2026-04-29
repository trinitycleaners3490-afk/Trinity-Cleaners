# Trinity Cleaners — Git + Netlify Setup Guide

## What we fixed
- Added `public/robots.txt` → tells Google it can crawl everything
- Added `public/sitemap.xml` → tells Google all your pages
- Updated `netlify.toml` → added caching + security headers

---

## STEP 1 — Push the full project to GitHub

Open your terminal (or Git Bash on Windows) and run these commands
**one at a time** from inside the project folder.

```bash
# 1. Go into the project folder
cd trinity-cleaners-netlify

# 2. Initialize git (skip if already a git repo)
git init

# 3. Stage ALL files
git add .

# 4. Make your first commit
git commit -m "Initial commit - full site with sitemap and robots.txt"

# 5. Connect to your GitHub repo
#    Replace YOUR_USERNAME and YOUR_REPO_NAME below
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# 6. Push to GitHub
git push -u origin main
```

> **Note:** If you already have a GitHub repo connected and it has the
> sitemap commit on it, run this instead of step 5:
> ```bash
> git remote set-url origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
> ```

---

## STEP 2 — Connect GitHub to Netlify (one-time setup)

1. Go to **app.netlify.com** → click your site
2. Go to **Site configuration → Build & deploy → Continuous deployment**
3. Click **Link to Git provider** → choose **GitHub**
4. Select your repo (`YOUR_REPO_NAME`)
5. Set these build settings (they match `netlify.toml` so Netlify may
   auto-fill them):
   - **Build command:** `npm run build`
   - **Publish directory:** `dist`
6. Click **Save & deploy**

> Once linked, every `git push` to `main` will auto-deploy your site.

---

## STEP 3 — Making changes going forward

Every time you change a file:

```bash
git add .
git commit -m "describe what you changed"
git push
```

Netlify will automatically rebuild and redeploy in ~1-2 minutes.

---

## STEP 4 — Fix Google Indexing

After deploying, do these in Google Search Console:

1. **Submit your sitemap:**
   - Go to Search Console → Sitemaps
   - Enter `sitemap.xml` and click Submit

2. **Request indexing for your homepage:**
   - Paste `https://www.trinitycleaners.com/` into the top search bar
   - Click **Request Indexing**

3. **Verify robots.txt is live:**
   - Visit `https://www.trinitycleaners.com/robots.txt` in your browser
   - You should see the Allow rules

---

## File summary

| File | Purpose |
|------|---------|
| `public/robots.txt` | Tells Google: crawl everything + here's the sitemap |
| `public/sitemap.xml` | Tells Google all your URLs with priority |
| `netlify.toml` | Build config, SPA redirects, caching, security headers |
| `public/_redirects` | Backup SPA redirect (already existed) |

---

## ⚠️ Important: Update the domain in these files

If your actual domain is NOT `www.trinitycleaners.com`, update it in:
- `public/robots.txt` — line: `Sitemap: https://...`
- `public/sitemap.xml` — line: `<loc>https://...</loc>`
