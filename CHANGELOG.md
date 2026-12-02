# Changelog

All notable changes to this site are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added
- "My story" page (`about.html`): Bachelor of Science with Education, Biology and Chemistry teaching at Universal High School Kisaasi and Kyambogo College School, and software engineering with Custospark Company, with what each means for clients.
- Light and dark mode that follows the device setting, with a remembered toggle in the menu.
- "Reach out" button in the menu on every page, leading to the quote form.
- Conversion elements on every page: value strip, sticky reach-out bar with WhatsApp, "What you get" results section, FAQ and calls to action after each section.
- "School website or portal" option in the quote form.
- `ProfilePage`/`Person`, `FAQPage` and offer structured data; `about.html` in the sitemap.

### Changed
- Brighter, more colourful design (violet, magenta and coral) replacing the dark-only theme.
- Case study and 404 pages now share the main header, footer and stylesheet; `projects/case-study.css` removed.
- Quote form now sends leads through Formspree instead of FormSubmit, whose activation email never arrived.
- Clearer error message when the form service refuses a request; the reason is logged to the console.

## [1.0.0] - 2026-12-02

### Added
- One-page portfolio: hero, about, skills, projects, process, packages and contact sections.
- Universal High School Kisaasi project showcase with screenshots.
- Case study page for the Universal High School Kisaasi website (`projects/universal-high-kisaasi.html`).
- Three service packages with prices in UGX.
- Quote form that emails leads through FormSubmit, with phone and email fields, a spam trap, a thank-you message and a one-tap WhatsApp copy.
- Mobile navigation menu, scroll reveal animations and animated skill meters.
- Responsive layout for phones, tablets and desktops.
- SEO meta tags and schema.org structured data.
- Favicon, Open Graph share image, `sitemap.xml` and `robots.txt`.
- Custom 404 page.
- Deployment and customizing guides in `docs/`.
