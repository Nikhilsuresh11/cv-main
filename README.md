# Nikhil R — Portfolio

Static 3D portfolio site (HTML / CSS / Three.js). Built for **GitHub Pages**.

## Live

- Custom domain: [nikhil.dev](https://nikhil.dev) (via `CNAME`)
- Fallback: `https://nikhilsuresh11.github.io/cv-main/`

## Local preview

```bash
# any static server from repo root
npx serve .
# or
python -m http.server 8080
```

Open `http://localhost:3000` (or `8080`). ES modules need a real server, not `file://`.

## Deploy (GitHub Pages)

1. Repo **Settings → Pages → Build and deployment**
2. Source: **GitHub Actions**
3. Push to `main` — workflow `.github/workflows/pages.yml` deploys automatically

Custom domain is already set in `CNAME` (`nikhil.dev`). Point DNS:

| Type | Host | Value |
|------|------|--------|
| A / ALIAS / CNAME | `@` or `www` | GitHub Pages docs for your DNS host |

## Sections

- Mission / 3D hero
- **Wins** (elections, eSign, finance chatbot)
- Numbers
- Process (experience)
- Products + stack
- Contact
