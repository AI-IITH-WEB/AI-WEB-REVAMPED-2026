# Department of Artificial Intelligence, IIT Hyderabad

Redesigned department website, built with React, TypeScript, Vite and Tailwind
CSS. Development rules are in [skills.md](skills.md) and
[skills_home.md](skills_home.md). To add news, research or talks, see
[UPDATING.md](UPDATING.md).

## Setup

You need Node.js 22.12 or newer and Yarn 4 (the repository uses `yarn.lock`).

```bash
corepack enable
yarn install
npm run dev
```

The development server runs at
http://localhost:3000/AI-WEB-REVAMPED-2026/. No environment variables
are needed.

| Command           | Purpose                            |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Development server                 |
| `npm run build`   | Type-check and build into `dist/`  |
| `npm run preview` | Serve the production build locally |
| `npm run lint`    | ESLint and Prettier checks         |

## Structure

```
public/images/       Photos and logos, already resized for the web
public/documents/    PDF files linked from the pages
scripts/             Reads the Google Sheet before each build
sheet-template/      Column names for a new Google Sheet
src/pages/           One component per page
src/components/
  common/            Header, footer, breadcrumbs, links, portraits
  layout/            Page template, page index, back to top, scrolling
  search/            Search box in the header
  home/ content/       Home page cards; text pages from src/data/pages
  about/ program/ people/ admissions/ contact/   Parts used by one page
src/data/            All editable content
src/types/           Shapes of the content files
src/hooks/ src/utils/
```

## Updating content

| To change                                | Edit                                        |
| ---------------------------------------- | ------------------------------------------- |
| News, research highlights and talks      | The Google Sheet, see `UPDATING.md`         |
| News published before the sheet          | `src/data/newsArchive.json`                 |
| Events, awards, research, labs and so on | `src/data/pages/`                           |
| Admission notices, sessions, deadlines   | `src/data/admissions.ts`                    |
| Eligibility and selection text           | `src/components/admissions/`                |
| Faculty                                  | `src/data/faculty.json`                     |
| Staff                                    | `src/data/people.ts`                        |
| Programs, course areas, resources        | `src/data/programs.ts`                      |
| Curricula                                | `src/data/curricula.json`                   |
| Timetable (every semester)               | `src/data/timetable.json`, `timetable.ts`   |
| Course contents and references           | `src/data/courseContents.json`              |
| Committees and site maintainers          | `src/data/committees.ts`                    |
| Phone, email, address, menus, old URLs   | `src/data/site.ts`                          |
| Colours                                  | CSS variables at the top of `src/index.css` |

Site search and the menus read the same files, so they update automatically.
Portraits go in `public/images/people/` as 368 x 408 WebP files.

## Deployment

### GitHub Pages

The site is served from https://ai-iith-web.github.io/AI-WEB-REVAMPED-2026/.
`.github/workflows/deploy.yml` builds and publishes it on every push to `main`,
daily at 9:00 AM IST, and when started by hand from the Actions tab. Before
building it runs `scripts/fetch-sheets.mjs`, which reads the tabs listed in
`sheets.config.json`. Once per repository, set
**Settings > Pages > Build and deployment > Source** to **GitHub Actions**.

- The folder name is set once, as `BASE_PATH` in `vite.config.ts`. The router
  and image paths follow it. Wrap files from `public/` in `publicUrl()`.
- The build writes a copy of `index.html` for each page (`about.html` and so
  on), so opening or refreshing it returns 200. When you add a page, add it to
  `PAGES` in `vite.config.ts` and to `public/sitemap.xml` as well.
- `404.html` is the same copy. It handles old URLs and unknown addresses: the
  app loads normally, but the server status is 404.

### Moving to ai.iith.ac.in

Set `BASE_PATH` to `"/"`, change `SITE_ORIGIN` in `src/data/site.ts`,
`public/sitemap.xml` and `public/robots.txt`, rebuild and upload the contents of `dist/`. Two server
rules are needed:

1. Unknown paths must return `index.html`. On Apache: `FallbackResource /index.html`.
2. Old URLs should get 301 redirects for search engines. The mapping is
   `legacyRedirects` in `src/data/site.ts`; the app also applies it in the
   browser.

The student lists are still linked to the existing website, so keep that page
available, or move it, before replacing the site at the same address.
