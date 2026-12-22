# Itransition Task 4

A Rock-Paper-Scissors game with configurable odd-sized move sets, English and
Russian localization, and HMAC commitment verification.

## Run locally

```sh
npm ci
npm run dev
```

## Deploy to GitHub Pages

The GitHub Actions workflow builds and deploys the site whenever `main` is
updated. In the repository settings, open **Pages** and set **Build and
deployment** to **GitHub Actions**. Push the project to the `main` branch; the
workflow will publish the production build to GitHub Pages.

The Vite base path is derived from the repository name during GitHub Actions
builds, so project sites work from `https://<owner>.github.io/<repository>/`.
Local development continues to use the root path.

## Checks

```sh
npx tsc --noEmit
npm run build
npm run lint
```
