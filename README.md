# Volkswagen GPS Guide

## Shared header management
Edit the navigation markup inside the `<template id="shared-site-header">` element in `index.html`. The `header.js` file fetches `index.html` and inserts that template into the homepage and every article page. Keep the template ID unchanged.

The three requested navigation links currently use `href="#"`:
- Update Now
- Login Now
- Get Support

## Files
- `index.html` — homepage and master editable header template
- `header.js` — shared header loader
- `style.css` — site-wide styling
- `articles/` — 100 article pages
- `sitemap.xml` — homepage plus all article URLs
- `robots.txt` — crawler instructions
- `404.html` — not-found page

## Publishing
Upload the contents of this folder to the root of the `volkswagengps.github.io` repository. Preserve the `articles/` folder. GitHub Pages should serve the site from the repository root.

## Important
Article URLs are preserved exactly as supplied. Article H1 titles are generated from those URL slugs. Each article has its own title, description, keywords, canonical URL, Open Graph metadata, and original informational body. Vehicle services and menus vary by model year, region, and equipment; verify instructions against the vehicle manual and official regional Volkswagen resources.
