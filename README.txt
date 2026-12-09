ROLUX STUDIOS - website (live design + new pages)

WHAT THIS IS
The look of your live site (neutral greys, logo orange, asymmetric hero with the brand card, Playfair Display + DM Sans),
plus the pages and features added since: services, FAQ, cost estimator, project brief, journal (4 notes + RSS),
4 case studies, press kit, privacy page, 404, offline service worker.

DEPLOY (GitHub Pages)
1. Back up the repository.
2. Extract this ZIP into the repository root, merging folders and replacing files.
3. Commit and push, then test: home, each case study, journal, an article, press kit, contact form,
   theme toggle and the mobile menu.

NOTES
- v7: hero fits the first screen with a clean studio photo (assets/studio-photo.webp, cropped from studio-desk.webp); consistent top spacing on every inner page; reading-progress bar on articles and case studies; header shadow on scroll; Copy RSS link buttons.
- Fonts are self-hosted in assets/fonts (no Google Fonts requests).
- URLs assume https://roluxstudios.github.io/roluxstudios/. Change the repo name there if it differs.
- Share image: assets/og-image.png (a JPG copy is included).
- Journal cover images are set per note in site-data.js ("cover": image + alt); notes without one get the orange R cover.
- The RSS buttons copy the feed link (for pasting into a reader like Feedly) instead of opening raw XML.
- If you edit site-data.js, run `node prerender.js` to regenerate pages and sw.js.
- A Cloudflare analytics placeholder (YOUR_TOKEN) was removed. Add a real beacon only if you want analytics, and mention it on privacy.html.

VERIFIED
- 12 pages, light and dark themes: no JavaScript errors, no horizontal overflow at 375 / 820 / 1440 px.
- WCAG AA contrast scan clean (text on solid backgrounds), both themes.
- Interactions tested: project filters, FAQ, estimator, theme toggle, mobile menu.
