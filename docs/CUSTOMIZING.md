# Customizing the site

Everything lives in three files, so most edits are a quick find-and-replace.

| What | Where |
|---|---|
| Text, sections, projects, prices | `index.html` |
| Colours, fonts, spacing | `assets/css/styles.css` |
| Menu, animations, quote form | `assets/js/main.js` |
| Photo, screenshots, favicon, share image | `assets/img/` |
| Search engine files | `sitemap.xml`, `robots.txt` |

## Colours and fonts

All theme colours are CSS variables at the top of `assets/css/styles.css`:

```css
:root {
  --bg: #0b1020;       /* page background */
  --primary: #4f8cff;  /* blue accent */
  --accent: #22d3a6;   /* green accent */
}
```

Change a value once and it updates across the whole site.

## Contact details

Search `index.html` for `256789881479` (WhatsApp/phone) and
`ignatiusarinaitwe1@gmail.com` (email) and replace every match.
Also update the two constants (`WHATSAPP_NUMBER`, `EMAIL`) at the top of the
**QUOTE FORM** block in `assets/js/main.js`, and the email in the form's
`action="https://formsubmit.co/..."` attribute in `index.html`.

## Contact form

The **Request a quotation** form emails each lead to you through
[FormSubmit](https://formsubmit.co), a free service that needs no server and no account.

How it works:

1. The visitor fills in their name, phone or email, package and message.
2. **Send request** posts the details to `https://formsubmit.co/ajax/<EMAIL>`.
   You receive a neat email with a table of the answers. Pressing **Reply**
   answers the visitor directly when they gave an email.
3. The visitor sees a thank-you message with a **Send a copy on WhatsApp** button,
   so you can also get the lead on your phone straight away.
4. **Send on WhatsApp instead** skips email and opens WhatsApp with the message ready.

**First-time activation:** the very first time the form is used on the live site,
FormSubmit emails you an **Activate Form** link. Click it once. Until you do, leads
are not delivered. Test it yourself right after publishing.

Built-in protection:

- A hidden `_honey` field catches spam bots (people never see it).
- If the internet fails, the visitor sees an error and can retry or use WhatsApp.
- Without JavaScript, the form still posts to FormSubmit and shows its thank-you page.

To hide your email address from the page source later, FormSubmit's activation
email gives you a random alias. Replace the email in the `action` attribute and
in `FORM_ENDPOINT` with that alias.

To change the email subject or layout, edit the `data` object in the
**QUOTE FORM** block (`_subject`, `_template`).

## Packages and prices

Each package is an `<article class="plan">` in the `#packages` section.

- Edit the name in `<h3>`, the price in `<p class="price">`, and the features in `<li>`.
- `<li class="bonus">` shows a gold star for free extras.
- Add `plan-featured` and a `<p class="ribbon">` to highlight a package.
- Keep each **Request this quote** button's `data-package` text **identical** to
  the matching `<option>` in the quote form, so the form pre-selects it.

## Skills

Each skill is an `<article class="skill">`. The bar length is set inline:

```html
<div class="meter"><span style="--w:75%"></span></div>
```

Add the `learning` class and a `<span class="tag">Learning now</span>` for skills in progress.
When you finish learning Django, remove `learning`, change the tag, and raise `--w`.

## Adding a new project

1. Save screenshots to `assets/img/projects/` (JPG, about 1440×900, under 200 KB).
2. For a small card, copy an `<a class="mini">` block in the `#work` section
   and change the language, title, description and link.
3. For a big showcase, copy the `<article class="feature">` block.
4. Always fill in the `alt` text for images. It helps blind visitors and Google.

### Writing a case study page

Every big project can have its own page in `projects/`.

1. Copy `projects/universal-high-kisaasi.html` and rename it, for example
   `projects/my-new-project.html`.
2. Update the `<title>`, `description`, `canonical` link and `og:image` in the `<head>`.
3. Edit each section: intro and quick facts, the problem, what I built,
   screenshots, responsive view, tech and process, and the call to action.
4. Image paths start with `../assets/img/projects/` because the page sits one folder down.
5. Add a "Read the case study" button to the project in `index.html`.
6. Add the new page to `sitemap.xml` so Google can find it.

The styles live in `projects/case-study.css` and use the same colours as the main site.

## Images

- Keep photos under 200 KB. Compress them at <https://squoosh.app>.
- Always set `width` and `height` on `<img>` to avoid layout jumps.
- Use `loading="lazy"` for images below the first screen.

## SEO checklist after edits

- Added or renamed a page? Update `sitemap.xml` (`<loc>` and `<lastmod>`), then
  resubmit it in Google Search Console.
- Changed your name, offer or photo? Update the share image
  `assets/img/og-image.jpg` (1200×630 pixels, under 300 KB). It shows when your
  link is shared on WhatsApp, Facebook or LinkedIn.
- `<title>` and `<meta name="description">` describe what you offer and where.
- The `application/ld+json` block in `<head>` matches your real phone, email and prices.
- After big changes, use **URL inspection → Request indexing** in Google Search Console.
