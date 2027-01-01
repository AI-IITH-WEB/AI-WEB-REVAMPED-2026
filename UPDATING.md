# Updating News, Research, Events and Talks

This guide is for anyone who keeps the home page up to date. You only need the
Google Sheet. The website reads it every morning at about 9:00 AM.

- **Website:** https://ai-iith-web.github.io/AI-WEB-REVAMPED-2026/
- **Update button:** https://github.com/ai-iith-web/AI-WEB-REVAMPED-2026/actions

> The sheet is published, so anyone can read it. Never put phone numbers,
> marks, private email addresses or other personal information in it.

## Add an Item

1. Open the Google Sheet and choose the tab: **News**, **Research**, **Events** or
   **Talks**.
2. Fill in a new row. The order of the rows does not matter.
3. Type `yes` in the `show` column. Type `no` to hide an item without deleting it.
4. It appears after the next morning update. To see it sooner, see
   [Run an Update at Once](#run-an-update-at-once).

Do not change the column names in the first row.

### News

| Column        | What to type                                          | Needed? |
| ------------- | ----------------------------------------------------- | ------- |
| `date`        | `2027-01-31` (year-month-day)                         | Yes     |
| `title`       | A short headline                                      | Yes     |
| `description` | One or two sentences                                  | No      |
| `link`        | A web address that starts with `https://`             | No      |
| `image`       | A link to a picture (see [Add a Photo](#add-a-photo)) | No      |
| `show`        | `yes` or `no`                                         | Yes     |

The home page shows the latest five. Every item stays in the News Archive.

### Research

The same columns as News, and `authors` for the names of the authors. The home
page shows the latest five.

### Events

For workshops, competitions and open days. Use the same columns as News, and:

- `end_date`: the last day, for an event of several days. Otherwise leave it
  empty.
- `venue`: where it takes place.

The home page shows the latest four. An event is marked "Upcoming" until its
last day is over.

### Talks

| Column        | What to type                              | Needed? |
| ------------- | ----------------------------------------- | ------- |
| `date`        | `2027-01-31`                              | Yes     |
| `start_time`  | `15:30` for 3:30 PM (24-hour Indian time) | Yes     |
| `end_time`    | `16:30`                                   | Yes     |
| `title`       | Title of the talk                         | Yes     |
| `speaker`     | Name of the speaker                       | Yes     |
| `affiliation` | University or company                     | No      |
| `photo`       | A link to a photo of the speaker          | No      |
| `venue`       | Room, or "Online"                         | No      |
| `abstract`    | Summary of the talk                       | No      |
| `show`        | `yes` or `no`                             | Yes     |

You do not need to move a talk when it is over. It goes from Upcoming Talks to
Recent Talks by itself at its end time.

## Add a Photo

1. Upload the photo to Google Drive. Use a JPG, PNG, WebP or GIF file smaller
   than 8 MB.
2. Right-click it and choose **Share > Share**. Under **General access**, choose
   **Anyone with the link**.
3. Choose **Copy link** and paste the link into the `photo` or `image` column.

The website makes its own copy of the photo at the next update. Ask the speaker
before you publish their photo.

## Run an Update at Once

You need a GitHub account with access to the website's repository.

1. Open the update button link at the top of this guide.
2. Choose **Deploy to GitHub Pages** on the left.
3. Choose **Run workflow**, then the green **Run workflow** button.
4. Wait for the green tick, usually a few minutes, and reload the website.

Google can take about five minutes to publish a change in the sheet. If your
change is missing, wait and run the update again.

## Fix Common Errors

If something in the sheet is wrong, the website is not changed: the last working
version stays online. A red cross appears on the Actions page. Open that run to
read the message, which names the tab and the row.

| Message                                    | What to do                                                                                 |
| ------------------------------------------ | ------------------------------------------------------------------------------------------ |
| the date ... must look like 2027-01-31     | Retype the date. If Google changes it back, choose **Format > Number > Plain text** first. |
| "start_time" ... must look like 15:30      | Use 24-hour time without AM or PM.                                                         |
| "end_time" must be later than "start_time" | Check both times.                                                                          |
| "title" is empty                           | Fill in the cell, or type `no` in `show`.                                                  |
| "show" must be yes or no                   | Type only `yes` or `no`.                                                                   |
| the link ... must start with https://      | Copy the whole address from the browser.                                                   |
| the picture link does not open a JPG ...   | Share the photo with **Anyone with the link**, then copy the link again.                   |
| the picture is larger than 8 MB            | Use a smaller photo.                                                                       |
| these column names are missing             | Restore the first row exactly as in the tables above.                                      |
| the tab could not be read                  | Run the update again. If it fails again, check that the tab is still published.            |

**The daily update has stopped.** GitHub can start it late, and it switches the
schedule off after 60 days without any change to the repository. Open the
Actions page, choose **Deploy to GitHub Pages** and then **Enable workflow**.

## First-Time Setup

This is done once.

1. Create a Google Sheet with four tabs named **News**, **Research**,
   **Events** and **Talks**. For each tab, use **File > Import** with the matching file from
   the `sheet-template` folder. It contains the column names.
2. Select the `date`, `end_date`, `start_time` and `end_time` columns and choose
   **Format > Number > Plain text**.
3. Choose **File > Share > Publish to web**. Choose the **News** tab and
   **Comma-separated values (.csv)**, then **Publish**. Copy the link. Repeat
   for the other three tabs. Do not publish the entire document.
4. Paste the four links into `sheets.config.json`:

   ```json
   {
     "news": "https://docs.google.com/...output=csv",
     "research": "https://docs.google.com/...output=csv",
     "events": "https://docs.google.com/...output=csv",
     "talks": "https://docs.google.com/...output=csv"
   }
   ```

5. Save the change to the `main` branch. The website updates by itself.
