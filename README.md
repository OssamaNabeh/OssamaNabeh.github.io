# Osama Nabih — Portfolio

A premium single-page portfolio built with **React + Vite + Framer Motion + Lucide** and hand-written CSS (design tokens in `src/styles/index.css`). Deployable to GitHub Pages as a user site.

## Run locally

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
npm run preview    # serve the production build locally
```

## Edit your content (all in `src/data/`)

| File | What to change |
|------|----------------|
| `profile.js` | **Email, GitHub, LinkedIn** (placeholders!), CV file name, nav links |
| `projects.js` | Each project's `github` and `demo` URLs, plus `allProjectsUrl` |
| `skills.js` | Skills, honest level tags (`academic` / `foundation` / `practical` / `learning`), services, interests |
| `education.js` | Coursework map and about cards |

**Placeholders (nothing is invented):**
- `github`, `linkedin`, project `github`/`demo` are empty → their buttons render disabled as "coming soon" until you add real URLs.
- `email` is `your.email@example.com` → set your real address; the contact form and email icons use it.
- `public/Osama-Nabih-CV.pdf` is a placeholder PDF → replace it with your real CV (same name).
- Skill level tags are my best guess from your description — adjust to match reality.

## Contact form
No backend is configured, so the form validates fields, URL-encodes the data and opens the visitor's email app via `mailto:`. To use a real service later (Formspree, EmailJS, etc.), change the `submit` handler in `src/components/Contact.jsx`.

## Publish to GitHub Pages (`username.github.io`)

1. On GitHub create a **public repository named exactly `<your-username>.github.io`**.
2. In this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. The workflow `.github/workflows/deploy.yml` builds and deploys on every push to `main`. Your site appears at `https://<your-username>.github.io`.

*Alternative (no Actions):* `npm i -D gh-pages && npm run deploy`, then set Pages source to the `gh-pages` branch.

### Why it won't blank-page or break on refresh
- `vite.config.js` uses `base: './'`, so assets resolve at the site root or any sub-path.
- It is a single page with hash anchors (`#about`, …) — no client-side router, so refreshing never 404s.

## SEO
Title, description, Open Graph tags, favicon (`public/favicon.svg`) and an OG image (`public/og-image.svg`) are in `index.html`. Some social networks require PNG for OG images; if previews fail, export `og-image.svg` to PNG and update the tag.

## Structure
```
src/
  components/  Navbar, Hero, About, Education, Skills, Projects, Services, Interests, Contact, Footer (+ HeroVisual, ProjectVisual, ui)
  data/        profile.js, projects.js, skills.js, education.js
  styles/      index.css
```
Animations respect `prefers-reduced-motion`.
