# Malak El-Atfy — The Builder’s Universe

React 19, TypeScript, Vite 8, Tailwind, Motion for React and Lucide. All assets and fonts are served locally. No database service, API key or runtime server is required.

## Content and links

Edit `src/content.ts`, then rebuild. `projects` is the central typed project catalogue; `filters` matches `category` or additional `tags`. Use `cover` for a public image path (e.g. `/art/grid0.webp`). Each project has six optional destinations:

```json
"links": { "demo": "", "github": "", "video": "", "linkedin": "", "documentation": "", "pitch": "" }
```

Paste full public HTTPS URLs between the quotes. Use `pitch` for pitch decks and `documentation` for supporting documents. `Resources` in `src/Projects.tsx` hides empty, malformed and non-HTTP(S) URLs, and opens valid destinations in a separate tab. Check public access manually before publishing. Project resources include owner-provided destinations and links from the earlier portfolio. The portfolio intentionally doesn't substitute social profiles for project-specific links.

Append projects rather than sorting them: zero-based indices in `links` (skill-track mapping), `skills`, `timeline.projects` and `ventures` reference the project array. Keep `links` aligned with `tracks`. `timeline` drives both Journey and Achievements. The first dated result is in 2021. The 2020 entry documents learning, not competition results. `chapters` maps each year to three tracks and shared events. `photos` maps years to the portfolio images in `public/journey`. `experience` groups internships/education, leadership, and training/events. Edit `socials`, `roles`, `bio` and `approach` here too.

## Assets

`public/art/` contains Malak’s real portrait (`malak.webp`), portrait composites (`persona0–2.webp`) and role icons (`symbol0–2.webp`), illustrative project covers (`grid0–8.webp`), universe artwork and the social card (`share.jpg`). Images are not claims of production hardware or verified product screenshots. The portal uses an icon fallback. For new assets use lowercase hyphenated WebP names. Project Vault previews: [desktop](screenshots/vault-1440.png) and [mobile](screenshots/vault-390.png). Earlier layout captures: [desktop](screenshots/1440.png) and [mobile](screenshots/390.png).

## Build and deploy

Use Node 22.13+ and pnpm 10. Run `pnpm install --frozen-lockfile`, `pnpm exec tsc --noEmit`, then `pnpm build`. For local development outside Make use `pnpm dev`. Make manages its own preview. Format source with `pnpm format src`.

Publish the contents of `dist/` to the root of an HTTPS static host, or configure a static host to run `pnpm build` and publish `dist`. No route rewrites are required. Before public release set `openGraph.image` in `.figma/make/site.json` to the absolute HTTPS URL of `/art/share.jpg` on the final domain, rebuild and verify the sharing preview. Confirm all contact links, filter results and keyboard navigation after deployment.
