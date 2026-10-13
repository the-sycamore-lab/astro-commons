# Handyman Template

A static-site template for brochure sites for small handyman businesses, built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).

You fill in one company's details, build, and deploy. Each client gets their own build. Every feature listed below is optional and is switched on or off per client.

> **Status:** early. The repo is still the Astro starter. This README describes the planned feature set.

## How it works

- **Run by the developer.** You set up and maintain each client site. Clients don't edit content themselves.
- **One company per build.** A build produces a single site for a single business.
- **Multi-page.** Each site has a home page, a services overview, a page per service, about, contact, gallery and service-area pages. Each page can be switched off.

## Features

Everything here can be toggled per client.

### Lead capture

- Sticky click-to-call and click-to-text buttons on mobile
- Contact / quote request form
- Online booking
- Embedded Google Map of the service area
- WhatsApp / Messenger links

### Branding and layout

- Per-client logo, color palette and fonts
- Several layout or theme variants to choose from

### Trust and social proof

- Reviews and testimonials
- Project gallery with before/after photos
- License, insurance and years-in-business badges
- Certifications and affiliations (e.g. BBB, Angi)

### SEO

- Pre-rendered static HTML (SSG)
- Local business SEO

### Internationalization

- Multi-language sites

### General

- Responsive, mobile-first design

## Getting started

Requires Node.js `>=22.12.0`.

```sh
npm install
npm run run       # dev server (astro dev --host), http://localhost:4321
npm run build     # production build to ./dist/
npm run preview   # serve the production build locally
```

## Open decisions

These are still being decided:

- How client sites receive template updates (fork per client, external client data, or an npm package)
- Format of client data (typed config, content collections, or a single YAML/JSON file)
- What a layout variant means (whole themes, per-section variants, or both)
- Hosting target and form backend
- Booking: embed a third-party scheduler or build one
- Reviews source: manual, Google Places at build time, or both
- SEO scope: structured data, sitemap, OG images, FAQ schema, blog
- i18n details: supported locales, who translates, URL scheme
- Analytics provider and cookie consent
