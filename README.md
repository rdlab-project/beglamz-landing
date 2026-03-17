# BeGlamz Salon & Reflexology — Landing Page

Static, mobile-first landing page for **BeGlamz Salon & Reflexology** located at Mall Ambassador, South Jakarta.

## 🌐 Live URL

> To be updated after deployment: `https://beglamzsalon.github.io/`

---

## 📁 Project Structure

```
beglamz-landing/
├── index.html          # Main page (single-page layout)
├── css/
│   └── style.css       # Mobile-first stylesheet (design tokens, components)
├── js/
│   └── main.js         # Vanilla JS (nav, scroll effects, animations)
├── assets/
│   └── (placeholder)   # Add logo.png, og-image.jpg, favicon here
└── README.md           # This file
```

---

## ✅ Features Implemented

| Req | Feature |
|-----|---------|
| FR-01 | Hero banner with logo placeholder, tagline, WhatsApp CTA |
| FR-02 | About section with stats grid |
| FR-03 | Services cards (Hair Care, Reflexology, Nail Care, Facial) |
| FR-04 | 3 testimonial cards with avatar initials |
| FR-05 | Google Maps embed + address + operating hours |
| FR-06 | WhatsApp deep link (`wa.me`) with pre-filled message |
| FR-07/09 | Instagram section with static fallback link |
| FR-08 | Full SEO meta, Open Graph, LocalBusiness JSON-LD |
| FR-10 | Sticky anchor nav with mobile hamburger menu |
| NFR-03 | Mobile-first, responsive at 640px & 960px breakpoints |
| NFR-04 | WhatsApp FAB fixed bottom-right, always visible |
| NFR-05 | WCAG AA color contrast compliant |
| NFR-10 | Clean, well-commented HTML/CSS/JS |

---

## 🚀 Deploy to GitHub Pages

### Step 1 — Create GitHub Repository

```bash
# Go to https://github.com/new
# Create repo: beglamzsalon.github.io  (or any name)
# Make it Public (required for free GitHub Pages)
```

### Step 2 — Push Code

```bash
cd /path/to/beglamz-landing
git init
git add .
git commit -m "Initial commit: BeGlamz landing page"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/beglamzsalon.github.io.git
git push -u origin main
```

### Step 3 — Enable GitHub Pages

1. Go to repository **Settings** → **Pages**
2. Under **Source**, select `Deploy from a branch`
3. Branch: `main`, folder: `/ (root)`
4. Click **Save**
5. Wait ~1-2 minutes, then visit `https://YOUR_USERNAME.github.io/beglamzsalon.github.io/`

### Step 4 — (Optional) Custom Domain

1. Add a `CNAME` file to the repo root with your domain: `beglamz.co.id`
2. In Pages settings, add custom domain
3. Update DNS: add `CNAME` record pointing to `YOUR_USERNAME.github.io`

---

## ☁️ Deploy to Cloudflare Pages (Alternative)

```bash
# Via Cloudflare Dashboard:
# 1. Go to Workers & Pages → Create application → Pages
# 2. Connect to Git → select repo
# 3. Build settings: leave empty (static site, no build command)
# 4. Deploy!
```

Or via Wrangler CLI:

```bash
npm install -g wrangler
wrangler pages deploy . --project-name=beglamz-landing
```

---

## 🔧 Local Development

No build tools required. Just open `index.html` in a browser, or serve locally:

```bash
# Python (built-in)
python3 -m http.server 8080

# Node.js
npx serve .

# VS Code
# Install "Live Server" extension → right-click index.html → Open with Live Server
```

---

## 📝 Customization Checklist

Before going live, update these placeholders:

- [ ] **Logo**: Replace `✦ BeGlamz` text logo with actual logo image in `assets/logo.png`
- [ ] **OG Image**: Add `assets/og-image.jpg` (1200×630px) for social sharing
- [ ] **Favicon**: Add `assets/favicon.ico` or `.png` and link in `<head>`
- [ ] **WhatsApp number**: Replace `+6281234567890` with real number
- [ ] **Google Maps**: Update the Maps embed URL with exact storefront location
- [ ] **Instagram**: Confirm `@beglamzsalon` is the correct handle
- [ ] **Canonical URL**: Update `<link rel="canonical">` and OG URL with real domain
- [ ] **Operating hours**: Confirm exact hours with the client

---

## 🎨 Design Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--color-rose` | `#F4A7B9` | Primary brand color |
| `--color-rose-dark` | `#E07A90` | Hover states, accents |
| `--color-charcoal` | `#2D2D2D` | Primary text |
| `--font-heading` | Playfair Display | All headings |
| `--font-body` | Inter | Body text |

---

*Built with ❤️ by rdlab — plain HTML/CSS/JS, no frameworks.*
