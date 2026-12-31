# Villa Bellora

[Explore the live site](https://carinasylvester.github.io/villa-bellora/)

![Sunrise at Villa Bellora](public/preview.jpg)

A fictional day on Lake Como, built with React, TypeScript and Vite. The hotel, menus, inventory and prices are fictional. Both reservation flows run entirely in the browser. They collect no personal information, send nothing and reset on close.

## Local development

Use Node.js 22.12 or newer and npm. Run these commands from the folder containing package.json.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. No account, backend or environment settings are required.

## Production

```sh
npm run build
npm run preview
```

The build type-checks the source and writes the static site to `dist/`. Serve that directory over HTTP. Relative URLs support both root and repository subdirectory hosting.

## GitHub Pages

1. Commit this project at the root of your repository. Include the hidden .github folder and .env file, which contains only a relative fallback for the social preview.
2. In Settings → Pages, choose GitHub Actions as the source.
3. On the default branch, open Actions → Deploy Villa Bellora → Run workflow. Repeat manually to publish changes.

Pushes alone do not deploy. The workflow supplies the Pages base URL for the Open Graph image. For other hosts, optionally build with VITE_SITE_URL set to the public site URL without a trailing slash.

## Project guide

- `src/main.tsx` contains the chapter compositions, timeline observer, navigation, rooms, menus and experiences.
- `src/ui.tsx` contains the crest, responsive images, galleries, disclosures and native modal dialog.
- `src/data.ts` holds the copy, chapter times, image descriptions, room pricing and annual maintenance dates.
- `src/Booking.tsx` implements the calendar, date validation, occupancy limits, summary and confirmation. Stays use local calendar dates and count nights up to but excluding checkout. The table demo offers six evening sittings for one to eight guests.
- `src/style.css` defines the five palettes, typography, layouts, responsive rules and reduced-motion behavior.
- `public/img/` holds 28 original AI-generated photographs and their smaller WebP variants. They depict an imagined property and are not documentary images. No stock assets or remote image services are used.

Cormorant Garamond and DM Sans are bundled locally through Fontsource under the SIL Open Font License. Lucide provides the interface icons. License notices are in `public/`. The VB monogram and crest are custom SVG artwork.
