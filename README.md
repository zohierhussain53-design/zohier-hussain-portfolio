# Mechanical Design Engineer Portfolio

A responsive, single-page portfolio with custom HVAC and CAD-inspired vector artwork. It is a static site: no build step or server-side code is required.

## Before publishing

1. Review every statement in `portfolio-data.js`, especially the project roles, tool names, and technical descriptions.
2. Add your city, diploma institution and year, internship dates, LinkedIn URL, and optional CV file/link.
3. Keep only software, skills, responsibilities, and outcomes you can support with evidence.
4. The project images are screenshots supplied for this portfolio. Replace or crop them if you prefer cleaner project evidence.
5. `assets/excavator-ga-concept.svg` is an undimensioned portfolio concept. Use source CAD dimensions and review before treating it as an engineering release drawing.
6. Update the page language and copy if you prefer a Hindi or bilingual portfolio.

The project summaries are drafted from your supplied notes and screenshots. Confirm your individual contribution, design basis, and calculations before publishing. The mall HVAC screenshot is presented as portfolio evidence, not a construction set.

## Preview

Open `index.html` in a modern browser. The page works without a build command. Google Fonts load when a network connection is available; local system fonts are used otherwise.

## Publish

This is a static site with no build step.

- **Netlify Drop** is the quickest manual route: sign in, open the Netlify Drop page, and upload this folder. Netlify gives the site a public `netlify.app` URL. To update it, upload the revised folder to the same site.
- **GitHub Pages** is a good fit if you already use GitHub. Put the site in a repository and enable Pages; a GitHub Free account supports Pages for public repositories.
- **Cloudflare Pages** also supports direct upload of a folder or ZIP and gives a `pages.dev` URL.

Keep `index.html`, `portfolio-data.js`, `site.js`, `styles.css`, and the `assets` folder together. A custom domain is optional and can be connected at the host.

## Files

- `index.html` — portfolio page structure and metadata
- `portfolio-data.js` — personal details, projects, skills, and credentials
- `site.js` — page rendering and navigation behavior
- `styles.css` — responsive visual design
- `assets/` — supplied project screenshots, the excavator GA concept, process illustration, favicon, and social preview graphic
