# Even Cargo

Even Cargo works to create dignified employment opportunities for women in India's logistics, delivery, and wider gig economy. This website explains how the organisation connects women to mobility, skills, and employment, and shares what it has learned since 2016.

## Pages

| Route | What visitors can find |
| --- | --- |
| `/` | Even Cargo's ten-year journey, headline impact figures, employment philosophy, areas of work, and partnership links. |
| `/impact` | Placement and retention figures, a map of selected cities, findings on mobility and employment, the six-step employment model, Mahila Rozgar Maah campaign reach, inclusion projects, and the women's story listing. |

The Impact page reports campaign mobilisation reach separately from job placements.

## Run locally

Use Node.js 22.12 or later, or Node.js 20.19.x or later within the Node 20 release line. Run these commands from the directory containing `package.json`.

```sh
npm install
npm run dev
```


The frontend uses React, Vite, and plain CSS.

| File | What to edit |
| --- | --- |
| [src/App.jsx](src/App.jsx) | Route selection and the shared site layout. |
| [src/pages](src/pages) | Homepage and Impact page sections and image URLs. |
| [src/components](src/components) | Shared navigation, footer, buttons, sections, photography, and footprint map. |
| [src/contact.js](src/contact.js) | Contact and partnership email links. |
| [src/content.js](src/content.js) | Areas of work, impact findings, employment model, inclusion projects, and story names and locations. |
| [src/index.css](src/index.css) and [src/App.css](src/App.css) | Site colours, typography, component styles, and responsive layouts. |
| [index.html](index.html) and [public/even-cargo-icon.svg](public/even-cargo-icon.svg) | Page metadata and favicon. |
| [vercel.json](vercel.json) | Vercel routing for direct visits to client-side routes. |
