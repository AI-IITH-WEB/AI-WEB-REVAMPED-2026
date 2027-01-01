/**
 * Reads the News, Research, Events and Talks tabs of the Google Sheet, checks every
 * row, downloads the pictures and writes src/data/sheets.json.
 *
 * Nothing is written unless everything is correct. On any problem the script
 * lists what to fix and fails, which stops the deployment and leaves the
 * website as it was. See UPDATING.md.
 */
import { createHash } from "node:crypto";
import { appendFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUTPUT = path.join(ROOT, "src/data/sheets.json");
const IMAGE_FOLDER = path.join(ROOT, "public/images/sheet");
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

const IMAGE_TYPES = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

/** `picture` names the column that holds a picture link. */
const TABS = {
  news: {
    name: "News",
    columns: ["date", "title", "description", "link", "image", "show"],
    required: ["date", "title"],
    picture: "image",
  },
  research: {
    name: "Research",
    columns: [
      "date",
      "title",
      "description",
      "authors",
      "link",
      "image",
      "show",
    ],
    required: ["date", "title"],
    picture: "image",
  },
  events: {
    name: "Events",
    columns: [
      "date",
      "end_date",
      "title",
      "description",
      "venue",
      "link",
      "image",
      "show",
    ],
    required: ["date", "title"],
    picture: "image",
  },
  talks: {
    name: "Talks",
    columns: [
      "date",
      "start_time",
      "end_time",
      "title",
      "speaker",
      "affiliation",
      "photo",
      "venue",
      "abstract",
      "show",
    ],
    required: ["date", "start_time", "end_time", "title", "speaker"],
    picture: "photo",
  },
};

const problems = [];

/** Splits CSV text into rows, allowing quoted commas and line breaks. */
function parseCsv(text) {
  const rows = [];
  let row = [];
  let cell = "";
  let quoted = false;
  const source = text.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    if (quoted) {
      if (char !== '"') cell += char;
      else if (source[i + 1] === '"') {
        cell += '"';
        i++;
      } else quoted = false;
    } else if (char === '"') quoted = true;
    else if (char === "," || char === "\n") {
      row.push(cell.trim());
      cell = "";
      if (char === "\n") {
        rows.push(row);
        row = [];
      }
    } else cell += char;
  }
  if (cell !== "" || row.length > 0) rows.push([...row, cell.trim()]);
  return rows;
}

/** Tries three times, since short network failures are common. */
async function download(url) {
  let reason;
  for (let attempt = 0; attempt < 3; attempt++) {
    if (attempt > 0) await new Promise((r) => setTimeout(r, attempt * 2000));
    try {
      const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
      if (response.ok) return response;
      reason = `the server answered ${response.status}`;
    } catch (error) {
      reason =
        error.name === "TimeoutError" ? "it took too long" : error.message;
    }
  }
  throw new Error(reason);
}

const isDate = (value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(+date) && date.toISOString().startsWith(value);
};

/** Accepts "9:30" as well as "09:30", because Google Sheets drops the zero. */
const toTime = (value) => {
  const match = /^(\d{1,2}):(\d{2})(?::\d{2})?$/.exec(value);
  if (!match || Number(match[1]) > 23 || Number(match[2]) > 59) return null;
  return `${match[1].padStart(2, "0")}:${match[2]}`;
};

const isWebAddress = (value) => {
  try {
    return ["http:", "https:"].includes(new URL(value).protocol);
  } catch {
    return false;
  }
};

/** Sharing links of Google Drive open a viewer, so ask for the file itself. */
const directLink = (url) => {
  const id =
    /^https:\/\/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:.*&)?id=)([\w-]+)/.exec(
      url,
    )?.[1];
  return id ? `https://drive.google.com/uc?export=download&id=${id}` : url;
};

function checkRow(tab, row, where) {
  const report = (text) => problems.push(`${where}: ${text}`);

  for (const column of tab.required) {
    if (!row[column]) report(`"${column}" is empty.`);
  }
  if (row.date && !isDate(row.date)) {
    report(`the date "${row.date}" must look like 2027-01-31.`);
  }
  if (row.end_date && !isDate(row.end_date)) {
    report(`"end_date" is "${row.end_date}" but must look like 2027-01-31.`);
  } else if (row.end_date && row.end_date < row.date) {
    report(`"end_date" must not be before "date".`);
  }
  for (const column of ["start_time", "end_time"]) {
    if (!row[column]) continue;
    const time = toTime(row[column]);
    if (time) row[column] = time;
    else report(`"${column}" is "${row[column]}" but must look like 15:30.`);
  }
  if (row.start_time && row.end_time && row.end_time <= row.start_time) {
    report(`"end_time" must be later than "start_time".`);
  }
  if (row.link && !isWebAddress(row.link) && !/^\/(?!\/)/.test(row.link)) {
    report(`the link "${row.link}" must start with https://`);
  }
  const picture = row[tab.picture];
  if (picture && !isWebAddress(picture)) {
    report(`"${tab.picture}" must be a link that starts with https://`);
  }
}

async function readTab(tab, url) {
  if (!isWebAddress(url)) {
    problems.push(
      `${tab.name}: the address in sheets.config.json must start with https://`,
    );
    return [];
  }
  let response;
  try {
    response = await download(url);
  } catch (error) {
    problems.push(`${tab.name}: the tab could not be read (${error.message}).`);
    return [];
  }
  if (!response.headers.get("content-type")?.includes("text/csv")) {
    problems.push(
      `${tab.name}: the address is not a CSV link. Publish the tab again and choose "Comma-separated values (.csv)".`,
    );
    return [];
  }

  const [header = [], ...lines] = parseCsv(await response.text());
  const names = header.map((name) => name.toLowerCase());
  const missing = tab.columns.filter((column) => !names.includes(column));
  if (missing.length > 0) {
    problems.push(
      `${tab.name}: these column names are missing from the first row: ${missing.join(", ")}.`,
    );
    return [];
  }

  const rows = [];
  lines.forEach((line, index) => {
    if (line.every((cell) => cell === "")) return;
    const where = `${tab.name}, row ${index + 2}`;
    const row = Object.fromEntries(
      tab.columns.map((column) => [column, line[names.indexOf(column)] ?? ""]),
    );
    const show = row.show.toLowerCase();
    if (show === "no") return;
    if (show !== "yes") {
      problems.push(`${where}: "show" must be yes or no.`);
      return;
    }
    checkRow(tab, row, where);
    rows.push({ where, row });
  });
  return rows;
}

/** Returns the picture's bytes and the path it will have on the website. */
async function readPicture(url, where) {
  let response;
  try {
    response = await download(directLink(url));
  } catch (error) {
    problems.push(
      `${where}: the picture could not be downloaded (${error.message}).`,
    );
    return null;
  }
  const type = response.headers.get("content-type")?.split(";")[0].trim();
  const extension = IMAGE_TYPES[type];
  if (!extension) {
    problems.push(
      `${where}: the picture link does not open a JPG, PNG, WebP or GIF file. If it is on Google Drive, share it with "Anyone with the link".`,
    );
    return null;
  }
  const bytes = Buffer.from(await response.arrayBuffer());
  if (bytes.length > MAX_IMAGE_BYTES) {
    problems.push(`${where}: the picture is larger than 8 MB.`);
    return null;
  }
  const name = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  return { file: `${name}.${extension}`, bytes };
}

const withoutBlanks = (entry) =>
  Object.fromEntries(Object.entries(entry).filter(([, value]) => value));

async function main() {
  const config = JSON.parse(
    await readFile(path.join(ROOT, "sheets.config.json"), "utf8"),
  );
  const data = {};
  const pictures = new Map();

  for (const [key, tab] of Object.entries(TABS)) {
    data[key] = [];
    const url = config[key]?.trim();
    if (!url) {
      console.log(`${tab.name}: no link in sheets.config.json, skipped.`);
      continue;
    }
    for (const { where, row } of await readTab(tab, url)) {
      const source = row[tab.picture];
      const picture =
        source && isWebAddress(source)
          ? await readPicture(source, where)
          : null;
      if (picture) pictures.set(picture.file, picture.bytes);
      const image = picture ? `/images/sheet/${picture.file}` : "";
      const { date, title, description, link, authors } = row;
      data[key].push(
        withoutBlanks(
          key === "talks"
            ? {
                date,
                startTime: row.start_time,
                endTime: row.end_time,
                title,
                speaker: row.speaker,
                affiliation: row.affiliation,
                photo: image,
                venue: row.venue,
                abstract: row.abstract,
              }
            : {
                date,
                endDate: row.end_date,
                title,
                description,
                authors,
                venue: row.venue,
                link,
                image,
              },
        ),
      );
    }
    console.log(`${tab.name}: ${data[key].length} entries to show.`);
  }

  if (problems.length > 0) {
    console.error("\nThe website was not updated. Please fix the following:");
    for (const problem of problems) {
      console.error(
        process.env.GITHUB_ACTIONS ? `::error::${problem}` : `- ${problem}`,
      );
    }
    if (process.env.GITHUB_STEP_SUMMARY) {
      await appendFile(
        process.env.GITHUB_STEP_SUMMARY,
        `## The website was not updated\n\nThe last working version is still live. Please fix the following in the Google Sheet, then run the update again.\n\n${problems.map((problem) => `- ${problem}`).join("\n")}\n`,
      );
    }
    process.exitCode = 1;
    return;
  }

  await rm(IMAGE_FOLDER, { recursive: true, force: true });
  if (pictures.size > 0) {
    await mkdir(IMAGE_FOLDER, { recursive: true });
    for (const [file, bytes] of pictures) {
      await writeFile(path.join(IMAGE_FOLDER, file), bytes);
    }
  }
  await writeFile(OUTPUT, `${JSON.stringify(data, null, 2)}\n`);
}

await main();
