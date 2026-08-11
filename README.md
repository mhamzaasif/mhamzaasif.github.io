# Muhammad Hamza — Portfolio

Personal portfolio for [mhamzaasif.github.io](https://mhamzaasif.github.io).

Built with React, TypeScript, Vite and Lucide React. Deployed with GitHub Pages and GitHub Actions.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Before deploying

Update the placeholder email and LinkedIn URL in `src/App.tsx`.

The repository should be named exactly:

`mhamzaasif.github.io`

The default branch is `main`, and the deploy workflow only runs on pushes to `main`.

### Important: GitHub Pages source

In **Settings → Pages**, the "Source" must be set to **Deploy from a branch → GitHub Actions** (not "Deploy from a branch" pointing at the repository root).

If Pages is configured to serve the repository root instead, the site will appear blank and the browser will try to load the raw `.tsx` sources (e.g. `/src/main.tsx`) instead of the compiled build in `dist/`.


## Theme

The portfolio supports light and dark mode using Catppuccin-inspired pastel palettes:
- Dark: Catppuccin Mocha
- Light: Catppuccin Latte
- Theme choice is persisted in `localStorage`
- First visit respects the operating system preference
