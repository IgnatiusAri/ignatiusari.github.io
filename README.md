# ignatiusari.github.io

Personal portfolio website of **Arinaitwe Ignatius**, freelance software developer in Kampala, Uganda.

> Turning everyday problems into working software.

**Live site:** https://ignatiusari.github.io

---

## About

A fast, mobile-friendly multi-page site where clients can see what a website
will do for their business, read my story from science teacher to software
engineer, see proof of my work, compare service packages and request a
quotation on WhatsApp or by email.

## Features

- **Responsive design** for phones, tablets and desktops
- **Pages:** home (hero, results, about, skills, projects, process, packages, FAQ, quote form), My story (`about.html`), case study, 404
- **Light and dark mode** that follows the device setting, with a toggle that remembers the visitor's choice
- **Built to convert:** value strip on every page, "Reach out" in the menu, a sticky reach-out bar with WhatsApp, a call to action after each section, and an FAQ that answers common objections
- **Working quote form** that emails each lead through [Formspree](https://formspree.io) (free, no backend), with a one-tap WhatsApp copy and a spam trap
- **Package buttons** that pre-select the right package in the form
- **Scroll animations** and animated skill meters, respecting *reduced motion* settings
- **Accessible:** semantic HTML, skip link, keyboard-friendly menu, alt text, visible focus
- **SEO ready:** meta description, Open Graph share image, canonical URL, `sitemap.xml`, `robots.txt` and `schema.org` structured data
- **Custom 404 page**
- **Zero dependencies:** plain HTML, CSS and JavaScript

## Tech stack

| Layer | Tools |
|---|---|
| Markup | HTML5 |
| Styling | CSS3 (Grid, Flexbox, custom properties, media queries) |
| Scripts | Vanilla JavaScript (IntersectionObserver) |
| Fonts | Plus Jakarta Sans, JetBrains Mono (Google Fonts) |
| Hosting | GitHub Pages |

## Project structure

```
ignatiusari.github.io/
├── index.html              # Home page with packages, FAQ and quote form
├── about.html              # My story: science teacher to software engineer
├── 404.html                # Custom "page not found"
├── assets/
│   ├── css/styles.css      # All styles (theme variables at the top)
│   ├── js/main.js          # Menu, theme toggle, sticky bar, animations, quote form
│   └── img/
│       ├── photo.jpg
│       ├── favicon.svg     # Browser tab icon
│       ├── og-image.jpg    # Preview image for shared links
│       └── projects/       # Project screenshots
├── projects/
│   └── universal-high-kisaasi.html  # School website case study
├── docs/
│   ├── DEPLOYMENT.md       # Publish on GitHub Pages + Google setup
│   └── CUSTOMIZING.md      # Edit prices, projects, colours, contacts
├── sitemap.xml             # Page list for Google
├── robots.txt              # Tells search engines where the sitemap is
├── CHANGELOG.md
├── LICENSE
└── README.md
```

## Run locally

```bash
git clone https://github.com/IgnatiusAri/ignatiusari.github.io.git
cd ignatiusari.github.io
python -m http.server 8000
```

Then open <http://localhost:8000>, or use the **Live Server** extension in VS Code.

## Deployment

The site deploys automatically with GitHub Pages from the `main` branch.
See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for the full step-by-step guide,
including Google Search Console and Google Business Profile setup.

## Customizing

See [docs/CUSTOMIZING.md](docs/CUSTOMIZING.md) to change prices, add projects,
update contact details or tweak the colours.

## Featured project

**[Universal High School Kisaasi website](https://ignatiusari.github.io/universal-high-kisaasi-website/)**
([code](https://github.com/IgnatiusAri/universal-high-kisaasi-website)): a
6-page responsive school website built as my capstone project at Custospark Company Ltd.
Read the full [case study](https://ignatiusari.github.io/projects/universal-high-kisaasi.html):
the problem, what I built, the tech, screenshots and the mobile view.

## Contact

- WhatsApp / phone: [+256 789 881 479](https://wa.me/256789881479)
- GitHub: [@IgnatiusAri](https://github.com/IgnatiusAri)

## License

The source code is released under the [MIT License](LICENSE).
The photo, screenshots, written content and prices are © Arinaitwe Ignatius, all rights reserved.
