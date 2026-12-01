# Ian Sargent — Portfolio

A React + TypeScript + Mantine portfolio built with Vite and configured for free GitHub Pages hosting.

## Run locally

```bash
npm install
npm run dev
```

## Personalize before publishing

1. Replace `public/profile-placeholder.svg` with your own portrait. Keep the filename `profile-placeholder.svg` only if you replace it with another SVG; for a JPG/PNG, update the image path in `src/App.tsx`.
2. Update the GitHub and LinkedIn URLs in `src/App.tsx` (search for `https://github.com/` and `https://www.linkedin.com/`).
3. Update the email address if needed.
4. Replace `public/Ian-Sargent-Resume.pdf` with your latest résumé, keeping that filename.
5. Review the role dates and descriptions in the résumé section so they reflect your current preferred wording.
6. Add project detail pages in `src/App.tsx` or split them into components as the site grows.

## Publish to GitHub Pages

1. Create a GitHub repository for the site and push this project to its `main` branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. Push to `main`. The included workflow installs dependencies, builds the site, and deploys `dist` to GitHub Pages.
5. Your site will be available at `https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/`.

For a user/organization site named `YOUR-USERNAME.github.io`, the same configuration works.

## Design

The palette uses CSS named-color values inspired by the classic ggplot2 navy/tomato pairing:
- Navy: `#000080`
- Tomato: `#FF6347`
- Warm paper: `#F7F6F2`

The app uses `HashRouter`, so the outlined Projects, Writing, and About pages work on GitHub Pages without server-side route rewrites.
