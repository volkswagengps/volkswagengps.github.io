# Volkswagen GPS Login Guide

## Website contents
- `index.html` — simple informational homepage. It does not display article titles.
- `style.css` — shared styles for the homepage and all articles.
- `header.js` — loads the shared header from `index.html` into every article.
- `articles/` — 100 individual HTML articles, each written to exceed 1,000 words.
- `robots.txt` — crawler instructions and sitemap location.
- `sitemap.xml` — homepage and all 100 article URLs.

## Edit the shared header once
Open `index.html` and edit the `<header id="site-header"> ... </header>` block. Article pages load this exact header from the homepage through `header.js`, so the same header changes appear on every article after deployment. Keep the `id="site-header"` unchanged.

The Login and Support buttons both currently use `href="#"` as requested.

## Change the site design
Edit `style.css`. It is linked by the homepage and all article pages.

## Publish on GitHub Pages
1. Extract this ZIP.
2. Upload the contents of the folder to the root of the repository `volkswagengps.github.io`.
3. In repository Settings → Pages, publish from the `main` branch and `/ (root)`.
4. Check the homepage and several article pages after deployment.
5. The sitemap will be available at `https://volkswagengps.github.io/sitemap.xml`.

## Important
This is an independent informational resource and is not affiliated with or endorsed by Volkswagen. Always follow official vehicle and connected-service documentation. Never collect visitors' passwords or verification codes.
