# Esther Ntinyari — Runway Portfolio

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://pages.github.com/)

A fashion and runway portfolio for **Esther Ntinyari**, a fashion model, trainer and pageant panelist based in Nairobi, Kenya.

The website brings runway appearances, fashion photography and video features together with Esther's profile and professional contact details. Its editorial visual direction uses a restrained black, ivory and red palette.

## Website sections

| Section | Description |
| --- | --- |
| **Home** | Introduces Esther and directs visitors to the portfolio sections. |
| **Runway** | Dedicated space for runway appearances, shows and related work. |
| **Gallery** | A collection of selected modelling and fashion photographs. |
| **Videos** | A section for runway footage, fashion films and video appearances. |
| **About** | Esther's profile, pageant titles and judging experience. |
| **Contact** | Professional enquiries, bookings and social media links. |

## Design and functionality

- Responsive layouts for mobile, tablet and desktop.
- Mobile navigation and consistent page navigation.
- Dark and light themes with the selected theme saved in the browser.
- Editorial typography and image-led layouts.
- Directory-based URLs for clean page addresses.
- Reduced-motion preferences respected.
- Video content prepared for user-initiated playback rather than autoplay.
- Shared site configuration and JavaScript for consistent behaviour.

## Search and social sharing

All six pages include page-specific titles and meta descriptions, canonical URLs, index/follow directives, Open Graph metadata and X (Twitter) large-image card metadata. Each page also includes WebPage structured data identifying the site and Esther's public professional profiles.

The repository includes:
- `robots.txt` to allow crawling and point crawlers to the sitemap.
- `sitemap.xml` listing the six public page URLs.
- `assets/images/social-preview.svg`, a branded 1200 × 630 social-sharing graphic.

Search engines decide when and how pages appear in results; metadata and a sitemap support discovery but do not guarantee indexing or rankings. Social platforms may cache previews after the first share. The social graphic is a typographic brand asset and does not use an unapproved model photograph.

## Technology

| Technology | Use |
| --- | --- |
| HTML5 | Page structure and accessible content |
| CSS3 | Responsive layouts, styling and themes |
| Vanilla JavaScript | Navigation, theme switching and interactive behaviour |
| JSON-LD / Schema.org | Structured page and profile information |
| Open Graph and X Cards | Link-sharing previews |
| GitHub Pages | Static website hosting |
| GitHub Actions | Automated publishing workflow |

## Project structure

```text
esther-ntinyari-runway/
├── .github/workflows/pages.yml
├── about/index.html
├── assets/
│   ├── css/style.css
│   ├── images/
│   │   ├── favicon.svg
│   │   └── social-preview.svg
│   └── js/main.js
├── contact/index.html
├── data/config.js
├── gallery/index.html
├── runway/index.html
├── videos/index.html
├── index.html
├── robots.txt
└── sitemap.xml
```

## Local preview

This is a static website and does not require a build step or package installation.

1. Clone the repository.
2. Open the project folder.
3. Open `index.html` in a browser, or run a local static server from the project directory.

## Publishing

The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`. It publishes the repository contents to GitHub Pages when changes are pushed to the `main` branch or when the workflow is manually run.

Enable publishing in **Settings → Pages → Build and deployment → GitHub Actions**.

Website: https://johnchege00.github.io/esther-ntinyari-runway/

## Related website

[Esther's modelling portfolio](https://johnchege00.github.io/esther-ntinyari/)

## Credits

Portfolio owner: **Esther Ntinyari**  
Design and development: [**John Chege**](https://johnchege00.github.io/)

© Esther Ntinyari. All rights reserved.
