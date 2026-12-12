# 420'Clock website

Static site built with [Eleventy](https://www.11ty.dev) and [Bootstrap](https://getbootstrap.com), deployed to GitHub Pages.

## Commands

```bash
npm install
npm start
npm run build
```

## Structure

- `src/_data` – site-wide values (name, support email, App Store URL) and navigation
- `src/_includes/layouts` – the page shell
- `src/_includes/partials` – head, header, navigation, footer
- `src/_includes/components` – reusable macros (cards, FAQ item, phone screenshot, App Store badge)
- `src/_includes/sections` – page sections, grouped by page
- `src/styles` – Sass partials compiled to one stylesheet
- `src/assets` – images, badges and the theme script

## Placeholders to replace

- `supportEmail` and `appStoreUrl` in `src/_data/site.json`
- Screenshots in `src/assets/img/screenshots`

## Deploying

Enable Pages in the repository settings with the source set to GitHub Actions, then push to `main`.
