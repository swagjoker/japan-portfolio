# Features

Each finished component, with a short description of how it works.

- [x] **Three-page structure.** Travel Ideas (`index.html`), Culture (`culture.html`) and Food (`food.html`). Each page uses semantic HTML: `header`, `nav`, `main`, `section`, `article` and `footer`.
- [x] **Navigation.** The same list of links in the `nav` on every page, so visitors can move between the three pages.
- [x] **Content items.** Each place, tradition or food is an `article` with a photo, a heading and a short description. Every photo has alt text describing it.
- [x] **Customs list.** The Culture page has a bulleted list of everyday customs for visitors.
- [x] **Color palette.** Navy, red, cream and white, chosen for strong contrast. The colors are listed in a comment at the top of `css/style.css`.
- [x] **Responsive CSS Grid gallery.** The grid container is `<section class="gallery">` and the grid items are its `<article class="item">` cards. It's mobile first: 1 column on phones (`1fr`), 2 on tablets (`@media (min-width: 768px)` with `repeat(2, 1fr)`) and 3 on desktops (`@media (min-width: 1024px)` with `repeat(3, 1fr)`). `gap: 24px` spaces the cards evenly.
- [x] **Cards.** Each item is a white card with a red top border, rounded corners and a shadow. The photos all crop to the same height with `object-fit: cover`.
- [x] **Header, footer and customs box.** Navy backgrounds with white text.
- [x] **Home page intro.** A large heading (3.4rem on desktop, 2.4rem on phones) with extra spacing so it's noticed first, and a high-contrast red "See the travel ideas" button that jumps to the gallery (`#places`).
- [x] **Featured destination cycler.** A box on the home page with a **Next destination** button (`js/featured.js`). The names are stored in an array and an `index` variable goes up by 1 on each click. An `if` statement resets it to 0 after the last destination. The box shows the current name, and the matching card gets a red outline.
- [x] **Navigation fits small phones.** `nav li:last-child { margin-right: 0; }` removes the extra space after the last link, so all three links stay on one line even at 280px wide.
- [x] **Photo credits.** Each page lists the title, photographer and license of its own photos, linked to the photo's Wikimedia Commons page.
- [x] **Published online.** Hosted with GitHub Pages at https://swagjoker.github.io/japan-portfolio/
- [x] **Typography hierarchy.** Noto Serif JP for headings and Noto Sans JP for body text, with fallback fonts. The sizes step down from the page title (3.25rem on desktop, 2.25rem on phones) to section headings (1.75rem), card titles (1.25rem), body text (1rem, line height 1.6) and captions (0.875rem). Paragraphs are capped at 65ch wide, and headings use `text-wrap: balance` so they wrap evenly on phones.
- [x] **Consistent page spacing.** One rule, `main > section + section { margin-top: 48px; }`, spaces the sections on all three pages, and `.intro > :last-child { margin-bottom: 0; }` makes every intro box end the same way.
- [x] **Current page in the menu.** The link for the page you're on has `class="active"` and `aria-current="page"`, and is underlined.
- [x] **Footer stays at the bottom.** `body` is a flex column and `main` has `flex: 1`, so the footer sits at the bottom of the window even on a short page.
