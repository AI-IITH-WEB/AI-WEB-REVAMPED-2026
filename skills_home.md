# Home Page and Site-Wide Instructions

Department of Artificial Intelligence, IIT Hyderabad

Current build: <https://ai-iith-web.github.io/AI-WEB-REVAMPED-2026/about>

## 0. Ground rules

- Follow the original website brief along with this file. If they conflict, ask before proceeding.
- Do not change existing content, and do not invent or research details. Ask when something is missing.
- Ask for permission before removing anything.

## 1. Header (all pages)

Use two header rows. Both stay fixed at the top while scrolling.

**First header:** the IITH logo first (left), the AI department logo in the middle, and a search box on the right, with "Search" as light placeholder text, where visitors type and see results directly. Nothing else.

**Second header** (directly below): these links, in this order:

1. About (`/about`)
2. Programs (`/programs`)
3. People (`/people`)
4. Admissions (`/admissions`)
5. Contact Info (`/contact`)

Requirements:

- Clicking the logos opens the home page.
- Highlight the link of the current page.
- The headers must not hide page content or section headings, including on mobile.

## 2. Logos

- Use the new logos from `public/logos/` (`iith-logo.png`, `ai-dept-logo.png`).
- Do not redraw, recolour, stretch or crop them.
- If a file is missing, stop and ask.

## 3. Back to top (all pages)

- Show a "Back to top" button at the bottom right only after the user has scrolled down, never at the top of the page.
- Use the same design and position on every page, and make it keyboard accessible.

## 4. About page

Make each of these a separate sub-page:

- About the Department (`/about/department`)
- Message from HOD (`/about/hod-message`)
- Programs Overview (`/about/programs-overview`)
- About the Logo (`/about/logo`)

The main About page shows only the title and the department statement (section 14). Do not show the sub-page links under the title; open sub-pages from the About menu in the second header.

Move the existing content without changing it.

## 5. Right-side index

Reference: <https://mimansajaiswal.github.io/>

- On long pages, show an index of the page's headings on the right.
- Clicking an entry scrolls to that section. Highlight the section being read.
- On small screens, collapse the index into a menu.

## 6. Home page (`/`)

Reference for layout and update workflow: <https://ee.iith.ac.in/index.html>

Sections, in order:

1. Department statement (section 14), followed by About the department with the existing department text.
2. News. Latest items first, with a link to the archive.
3. Research highlights.
4. Upcoming talks. Nearest date first.
5. Events. Latest first, with a link to all events.
6. Recent talks. Latest first.

Show News, Research highlights, Upcoming talks and Recent talks as cards in a two-column grid (one column on phones). News, Research and Recent talks show the latest five.

Each talk shows: title, speaker, affiliation, photo, abstract, venue, date and time (IST).

If a section has no entries, show a short "No items at present" message.

## 7. News archive (`/news/archive`)

- Copy all news previously published on the official website into this page, unchanged.
- Link to it from the home page as "Archived News".
- List anything that could not be copied.

## 8. Data from Google Sheets

One spreadsheet with four tabs. The first row holds these column names:

| Tab | Columns |
| --- | --- |
| News | `date`, `title`, `description`, `link`, `image`, `show` |
| Research | `date`, `title`, `description`, `authors`, `link`, `image`, `show` |
| Events | `date`, `end_date`, `title`, `description`, `venue`, `link`, `image`, `show` |
| Talks | `date`, `start_time`, `end_time`, `title`, `speaker`, `affiliation`, `photo`, `venue`, `abstract`, `show` |

- Dates use YYYY-MM-DD. Times use 24-hour IST.
- `show` is yes or no.
- Decide upcoming or recent from the talk's date and end time.
- Publish only these tabs as CSV. Published data is public, so the sheet must hold no private information.
- Keep the sheet links in one configuration file, `sheets.config.json`.
- The script is `scripts/fetch-sheets.mjs`.

## 9. Daily automatic update

- Use a GitHub Actions scheduled workflow.
- Run daily at 9:00 AM IST: `cron: "30 3 * * *"` (the schedule is in UTC).
- The workflow reads the sheet, checks the data, downloads photos into the site, builds and deploys.
- Add a manual "Run workflow" button for urgent updates.
- If reading or checking fails, keep the last working version live and report the error.
- Upcoming and recent talks must also be re-sorted in the browser, so a finished talk does not stay under "Upcoming".

## 10. Links

- Department content is linked to pages and files within this website. Do not link to the official website (`ai.iith.ac.in`); replace those links with pages and files in this project.
- Keep the existing links to other websites, such as faculty homepages, social media, maps, forms and other IIT Hyderabad pages.
- Copy linked documents and images into the project.
- Use paths that work under `/AI-WEB-REVAMPED-2026/`, and make direct visits and page refreshes work on GitHub Pages.
- Links entered in the Google Sheet may point to external sources, such as a paper or a meeting link.

## 11. Design consistency (all pages)

- One shared page template.
- One sans-serif font throughout: `Inter, Arial, sans-serif`.
- One heading system: a single H1 per page, then H2 and H3 in order, each level with a fixed size and weight.
- Consistent indentation, spacing, list style and colours.
- Justify paragraph and list text on all pages.
- Text blocks span the full content width.
- Do not show the ↗ arrow after hyperlinks.
- Add accent colour: amber highlight under section headings and the second header, a top stripe, coloured card bars and a light tint.

## 12. Update guide

Create `UPDATING.md` in plain language for non-programmers: how to add news, research and talks, how to add a photo, how to run an update at once, and how to fix common errors.

## 13. Checks before finishing

- [ ] Both headers stay fixed on desktop and mobile
- [ ] About sub-pages open from the About page
- [ ] Back to top works on every page
- [ ] No links point to the official website, except any entered in the sheet
- [ ] A test row added to the sheet appears after a manual run
- [ ] No existing content was changed or lost

## 14. Department statement

Use this text exactly, on the About page and the home page, with an accent bar beside it. It replaces the line beginning "India's first dedicated AI department".

> We believe that a strong foundation in mathematics is essential to understanding and advancing Artificial Intelligence. Our academic programmes place particular emphasis on rigorous mathematical training, equipping students with the theoretical knowledge, analytical thinking and problem-solving skills needed to understand the principles underlying intelligent systems. This foundation enables them to develop innovative AI methodologies, address complex real-world challenges and contribute to the future of Artificial Intelligence through research and technological advancement.

## 15. Heading capitalisation (all pages)

Write all headings, side headings and menu entries in title case, for example "About the Department". Keep short words such as "the", "of" and "and" in lower case unless they come first.
