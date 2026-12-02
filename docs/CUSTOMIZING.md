# Customizing the site

Most edits are a quick find-and-replace.

| What | Where |
|---|---|
| Home: hero, results, projects, packages, FAQ, form | `index.html` |
| My story (teaching + software journey) | `about.html` |
| Case study | `projects/universal-high-kisaasi.html` |
| Colours, fonts, spacing | `assets/css/styles.css` |
| Menu, theme toggle, sticky bar, animations, quote form | `assets/js/main.js` |
| Photo, screenshots, favicon, share image | `assets/img/` |
| Search engine files | `sitemap.xml`, `robots.txt` |

## Colours and fonts

All theme colours are CSS variables at the top of `assets/css/styles.css`.
Each one is written as `light-dark(light value, dark value)`:

```css
:root {
  --bg:      light-dark(#fbfaff, #0e0b22);  /* page background */
  --primary: light-dark(#5b3df5, #a294ff);  /* violet accent */
  --g1/--g2/--g3                            /* violet → magenta → coral gradient */
  --btn-grad                                /* gradient behind white button text */
}
```

Change a value once and it updates across the whole site, in both themes.

### Light and dark mode

The site follows the visitor's phone or computer setting. The sun/moon button
in the menu switches theme, and the choice is remembered in that browser.
Picking the system's own theme again clears the saved choice. Every page has
a small script right after `<meta name="color-scheme">` in `<head>` that applies
the saved theme before the page paints. Keep it when adding pages.

## Shared header, footer and conversion elements

Every page repeats the same blocks. When you change one, change it on every
page (`index.html`, `about.html`, `projects/*.html`, `404.html`):

- **Value strip** (`<div class="topbar">`): the offer shown above the menu.
- **Menu** (`<header class="nav">`): My story, Work, Packages, FAQ and the
  **Reach out** button, which leads to the quote form (`index.html#contact`).
- **Footer** (`<footer class="footer">`) with links and contact details.
- **Sticky bar** (`<aside class="cta-bar">`): slides up after the first screen
  with the offer, a **Reach out** button and WhatsApp. It hides while the quote
  form is on screen.

## Contact details

Search `index.html` for `256789881479` (WhatsApp/phone) and
`ignatiusarinaitwe1@gmail.com` (email) and replace every match.
Also update `WHATSAPP_NUMBER` at the top of the **QUOTE FORM** block in
`assets/js/main.js`. Quote emails go to the address set on the Formspree form;
change that in the Formspree dashboard, not in the code.

## Contact form

The **Request a quotation** form emails each lead to you through
[Formspree](https://formspree.io), a free service that needs no server.
The form ID is `meagynge` (signed in with Google as ignatiusarinaitwe1@gmail.com).
The free plan allows 50 submissions a month.

How it works:

1. The visitor fills in their name, phone or email, package and message.
2. **Send request** posts the details to `https://formspree.io/f/meagynge`.
   You receive an email with the answers. Pressing **Reply**
   answers the visitor directly when they gave an email.
3. The visitor sees a thank-you message with a **Send a copy on WhatsApp** button,
   so you can also get the lead on your phone straight away.
4. **Send on WhatsApp instead** skips email and opens WhatsApp with the message ready.

Every lead is also saved in the Formspree dashboard, so nothing is lost if an
email lands in Spam. Test the form yourself after any change.

Built-in protection:

- A hidden `_gotcha` field catches spam bots (people never see it).
- If the internet fails, the visitor sees an error and can retry or use WhatsApp.
- Without JavaScript, the form still posts to Formspree and shows its thank-you page.

To use a different Formspree form, replace `meagynge` in the form's `action`
attribute in `index.html` and in `FORM_ENDPOINT` in `assets/js/main.js`.

To change the email subject, edit `_subject` in the `data` object in the
**QUOTE FORM** block.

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

Case study pages use the shared `assets/css/styles.css` (section 17), so they
follow the same colours and light/dark theme as the rest of the site.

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
