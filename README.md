# BeninTravel

![BeninTravel: Benin, from the coast to the Atacora mountains](docs/apercu-github.png)

A travel guide to Benin, for the diaspora coming back and for visitors discovering the country: where to go, when to leave, how to prepare, and small-group stays led by local guides. The site itself is in French.

**Live site:** https://benin-travel-tau.vercel.app

> Bookings and the contact form are not open yet: there is no backend, so nothing is saved, charged or sent. The site says so, and both final buttons are disabled.

## Features

- **Home**: featured destinations, an interactive map of the regions, stays by interest, and a calendar of seasons and festivals.
- **Destinations**: history, key facts, places to see, and advice for visiting with respect (Ouidah for now).
- **Stays**: filters by region, interest, budget, duration, departure month and group size; sorting by price, duration or rating.
- **Stay page**: day-by-day programme, what is included, map, FAQ, and a total that updates with the number of travellers, in FCFA and euros (Koutammakou for now).
- **Booking**: a three-step flow (travellers, review and payment, confirmation) with form validation.
- **Trip preparation**: visa, health, safety, budget, transport and calendar.
- **About**: how guides are chosen, the team, and a contact form.
- **Responsive**, from 320 px phones to large screens.

## Tech stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 4 · React Router 7 · lucide-react

## Getting started

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev      # development server
npm run build    # type-check and production build
npm run lint     # ESLint
npm test         # automated tests
npm run preview  # preview the production build
```

GitHub runs the linter, the tests and the build on every push to `main` and on every pull request.

## Routes

| Path | Page |
|---|---|
| `/` | Home |
| `/destinations/:id` | Destination, e.g. `/destinations/ouidah` |
| `/sejours` | Stays; `?envie=memoire` opens the list already filtered |
| `/sejours/:id` | Stay page, e.g. `/sejours/koutammakou` |
| `/reservation/:id` | Booking |
| `/preparer` | Trip preparation |
| `/a-propos` | About and contact |
| anything else | "Page introuvable" (404) |

The build writes one HTML file per public page, with its own title, description and link preview, plus `sitemap.xml`, `robots.txt` and `404.html` (see `vite.pages.ts`). Titles and descriptions live in `src/data/pages.ts`.

## Project structure

```
src/
├── routes.tsx       # paths and their pages
├── components/
│   ├── Commun/      # shared components: header, footer, cards, map, form fields
│   └── pages/       # one folder per page, one file per section
├── data/            # site content: stays, destinations, regions, seasons...
├── hooks/           # catalogue filters, form errors
├── styles/          # theme (colours, fonts) and one stylesheet per page or block
├── tests/           # automated tests
├── utils/           # prices, dates, validation, booking links
└── VoyagesData.js   # the 20 offers of the previous version, no longer displayed
```

## Editing the content

- **Missing information** appears on the site as "À fournir" (to be provided). For stays, fill in the optional fields in `src/data/sejours.ts` and `src/data/fiches.ts`, and the label disappears.
- **A stay gets its own page** and can be booked once its price, duration, rating, departure dates, group size and details (`fiche`) are all filled in.
- **Changing the domain name**: update `URL_SITE` in `src/data/pages.ts`.
- **Opening bookings and contact**: connect a backend first, at the two `TODO` comments in `Paiement.tsx` and `Contact.tsx`, then set `RESERVATION_OUVERTE` and `CONTACT_OUVERT` to `true` in `src/data/ouverture.ts`.

## Still to do

- Backend for bookings, payment and contact messages.
- Photos: every image is currently a labelled placeholder.
- Content marked "À fournir", including visa and health information, and legal notices.
- English version: the EN button is inactive.

## Author

Built by [Eunock Yvan Aïhounhin](https://github.com/Eunock-web).
