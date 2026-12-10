# Japan Portfolio

A portfolio of travel ideas, culture and food in Japan, built as my final project for Web Design.

**James Lai · Web Design Final Project**

- **Live site:** https://swagjoker.github.io/japan-portfolio/
- **Code:** https://github.com/swagjoker/japan-portfolio

## Summary

Japan Portfolio is a 3-page website that introduces visitors to Japan:

| Page | What's on it |
|------|--------------|
| **Travel Ideas** (`index.html`) | 10 places to visit, a featured destination button and a large intro with a call-to-action button |
| **Culture** (`culture.html`) | Kimono, cherry blossom season, castles, old and new Japan, and customs to know |
| **Food** (`food.html`) | Sushi, ramen, takoyaki, matcha and izakaya |

It's built with HTML, CSS Grid, Google Fonts (Noto Serif JP and Noto Sans JP) and a small JavaScript file. I built it step by step with an AI coding agent (Claude), giving it one prompt at a time. Every prompt is recorded in [`PROMPT_LOG.md`](PROMPT_LOG.md), and every finished component is described in [`FEATURES.md`](FEATURES.md).

## Getting Started

1. Visit the live site, or download or clone this repository.
2. To run it on your own computer, open `index.html` in Chrome, Firefox or Safari. There's nothing to install.
3. To see the phone and tablet layouts, make the browser window narrower or use the browser's device toolbar (Inspect, then the phone icon).

```
japan-portfolio/
├── index.html        Travel Ideas page (home)
├── culture.html      Culture page
├── food.html         Food page
├── css/style.css     All styles: colors, grid, breakpoints
├── js/featured.js    Featured destination button
├── images/           19 photos from Wikimedia Commons
├── PROMPT_LOG.md     Every prompt given to the AI agent
├── FEATURES.md       Checklist of finished components
└── README.md         This file
```

## Full Feature List

- **Three pages** built with semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **Shared navigation** on every page that underlines the current page and stays on one line even on 280px-wide phones
- **Consistent spacing** on all three pages: every section is 48px apart, set by one shared CSS rule
- **High-contrast color palette:** navy, Japanese-flag red, cream and white
- **Typography hierarchy:** Noto Serif JP headings and Noto Sans JP body text, a clear size scale from page title to captions, 1.6 line height and paragraphs capped at 65ch
- **Responsive CSS Grid gallery:** 1 column on phones, 2 on tablets (`min-width: 768px`) and 3 on desktops (`min-width: 1024px`), using `repeat()` and `gap`
- **Photo cards** with matching heights (`object-fit: cover`), red top borders and shadows
- **Home page intro** with a large heading and a high-contrast "See the travel ideas" button
- **Featured destination button** that cycles through all 10 destinations using an array, an index and an `if` statement, and highlights the matching card
- **Customs to Know** list on the Culture page
- **Photo credits** on every page, with each photo's title, photographer and license
- **Alt text** on every image

## Credits

All photos come from [Wikimedia Commons](https://commons.wikimedia.org/) and are used under Creative Commons or public domain licenses. Each page lists the photographer and license for its photos at the bottom.
