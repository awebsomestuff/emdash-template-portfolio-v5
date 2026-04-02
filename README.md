# EmDash Portfolio Template

A minimal portfolio template for showcasing creative work, built with [EmDash](https://github.com/emdash-cms/emdash) and deployed on Cloudflare Workers with D1 and R2.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/awebsomestuff/emdash-template-portfolio)

## Features

- Project grid with hover effects
- Project detail pages with gallery
- Category filtering
- About page
- Dark/light mode
- SEO metadata
- Minimal, image-focused design
- RSS feed

## Pages

| Page | Route |
|---|---|
| Project grid | `/` |
| Single project | `/projects/:slug` |
| Category archive | `/category/:slug` |
| Static pages | `/pages/:slug` |

## Infrastructure

- **Runtime:** Cloudflare Workers
- **Database:** D1
- **Storage:** R2
- **Framework:** Astro + EmDash

## Local Development

```bash
npm install
npx emdash dev
```
