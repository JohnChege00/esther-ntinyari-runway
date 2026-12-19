# Esther Ntinyari — Runway Portfolio

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)](https://pages.github.com/)

A fashion and runway portfolio for **Esther Ntinyari**, a fashion model, trainer and pageant panelist based in Nairobi, Kenya.

The website is designed as an editorial showcase of Esther's modelling work. It brings runway appearances, fashion photography and video features together in one place, while giving visitors access to her background and professional contact details. The visual direction uses a restrained black, charcoal and off-white palette with editorial typography so the photography remains central to the experience.

## Website sections

| Section | Description |
| --- | --- |
| **Home** | Introduces Esther and directs visitors to the main portfolio sections. |
| **Runway** | Dedicated space for runway appearances, shows and related work. |
| **Gallery** | A visual collection of selected modelling and fashion photographs. |
| **Videos** | A section for runway footage, fashion films and video appearances. |
| **About** | Esther's profile, modelling background, pageant titles and judging experience. |
| **Contact** | Professional enquiries, bookings and social media links. |

## Design and functionality

- Responsive layouts for mobile phones, tablets and desktop screens.
- Mobile navigation and consistent page navigation.
- Dark and light themes, with the selected theme saved in the browser.
- Editorial typography and image-led page layouts.
- Directory-based URLs for clean page addresses.
- Reduced-motion preferences respected.
- Video content prepared for user-initiated playback rather than autoplay, helping visitors control data usage.
- Shared site configuration and JavaScript for consistent behaviour across pages.

## Technology

| Technology | Use |
| --- | --- |
| HTML5 | Page structure and accessible content |
| CSS3 | Responsive layouts, styling and themes |
| Vanilla JavaScript | Navigation, theme switching and interactive behaviour |
| GitHub Pages | Static website hosting |
| GitHub Actions | Automated publishing workflow |

## Project structure

```text
esther-ntinyari-runway/
├── .github/
│   └── workflows/
│       └── pages.yml
├── about/
│   └── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── images/
│   │   └── favicon.svg
│   └── js/
│       └── main.js
├── contact/
│   └── index.html
├── data/
│   └── config.js
├── gallery/
│   └── index.html
├── runway/
│   └── index.html
├── videos/
│   └── index.html
└── index.html
```

## Local preview

This is a static website and does not require a build step or package installation.

1. Clone the repository.
2. Open the project folder.
3. Open `index.html` in a browser, or run a local static server from the project directory.

## Publishing

The repository includes a GitHub Actions workflow at `.github/workflows/pages.yml`. It publishes the repository contents to GitHub Pages when changes are pushed to the `main` branch or when the workflow is manually run.

To enable publishing, open **Settings → Pages** in the repository and set **Build and deployment** to **GitHub Actions**. The site URL for this repository is:

`https://johnchege00.github.io/esther-ntinyari-runway/`

## Related website

[Esther's modelling portfolio](https://johnchege00.github.io/esther-ntinyari/)

## Credits

Portfolio owner: **Esther Ntinyari**  
Design and development: [**John Chege**](https://johnchege00.github.io/)

© Esther Ntinyari. All rights reserved.
