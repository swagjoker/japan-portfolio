# Prompt Log

Every prompt I give the AI coding agent (Claude) while building this project, with a short note on what we achieved.

---

## Prompt 1

> ok so first i want to create a portfolio of different travel ideas and the different cultures as well as what the different food is like in japan

**What we achieved:** Claude set up a new project with three pages:

- **Travel Ideas** (`index.html`): 10 places to visit, from Shibuya and Senso-ji in Tokyo to Fushimi Inari, Nara, Miyajima, Himeji and Mount Fuji.
- **Culture** (`culture.html`): kimono and yukata, cherry blossom season, castles, old and new Japan, and a list of customs to know.
- **Food** (`food.html`): sushi, ramen, takoyaki, matcha and izakaya.

Each page uses semantic HTML (`header`, `nav`, `main`, `section`, `article`, `footer`) with the same navigation, a photo and description for each item, and alt text on every image. A starting stylesheet (`css/style.css`) only resets spacing and sets a basic font, so layout, colors and fonts can be added in the next steps.

---

## Prompt 2

> please use colors of your opinion that contrast well with each other and also implement a CSS grid too

**What we achieved:**

- **Colors:** Claude picked a high-contrast palette and listed it in a comment at the top of `style.css`. It's navy (`#1f2a44`) for the header, footer and headings, Japanese-flag red (`#c8102e`) for accents, cream (`#faf7f2`) for the page background and white for the cards, with dark gray body text. White text sits on navy and dark text on cream and white, so everything stays easy to read.
- **CSS Grid:** the photo gallery on all three pages now uses `display: grid` with `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`. That fits as many 260px-wide columns as there's room for: three on a laptop, one on a phone. `gap` adds even spacing between cards.
- Each item is now a white card with a red top border, rounded corners and a soft shadow. The photos are cropped to the same height with `object-fit: cover`, so the cards line up.

---

## Prompt 3

> Look through my Japan website and find an existing section with several photos or cards. Use CSS Grid for that section. Start with one column on phones, then use `min-width` media queries for two columns on tablets and three on desktops. Use `repeat(3, 1fr)` for three equal columns and `gap` to space them out. Show me which element is the grid container and which elements are its grid items.

**What we achieved:** Claude used the card gallery that's on all three pages.

- **Grid container:** `<section class="gallery">`. It has `display: grid`.
- **Grid items:** each `<article class="item">` directly inside it, the photo cards.

The grid is now mobile first:

- **Phones:** `grid-template-columns: 1fr` gives one column.
- **Tablets:** `@media (min-width: 768px)` switches to `repeat(2, 1fr)` for two equal columns.
- **Desktops:** `@media (min-width: 1024px)` switches to `repeat(3, 1fr)` for three equal columns.

`gap: 24px` spaces the rows and columns. This replaced the earlier `auto-fit` version. Comments in `style.css` label the container, the items and each breakpoint. Claude checked it at 390px (1 column), 800px (2 columns) and 1200px (3 columns).

---

## Prompt 4

> Look at the first screen of my Japan homepage. I want people to notice the main heading first and know where to click next. Make one or two changes using font size, contrast, or spacing, and explain how each change guides the reader’s eye.

**What we achieved:** Claude made two changes to the intro section of the home page.

1. **Font size and spacing on the heading.** "Travel Ideas for Japan" grew from 2.2rem to 3.4rem on tablets and desktops (2.4rem on phones), and the intro got more padding and a bigger gap before the cards. A larger heading surrounded by empty space is the heaviest thing on the screen, so the eye lands there first. Before, the heading was only a little bigger than the card titles, so nothing stood out.
2. **Contrast on a new "See the travel ideas" button.** It's a solid red button (`#c8102e`) with white bold text, placed right under the intro text. It's the only solid red block on the first screen, so after reading the heading and intro the eye jumps to it and knows that's the next click. It links to the gallery (`#places`) and darkens on hover.

Claude checked the new layout on desktop and phone and confirmed the button jumps to the gallery.

---

## Prompt 5

> If my site has several destination cards, add a simple button that cycles through them as featured destinations. Store the destination names in an array and use an `if` statement to go back to the first destination after the last one. Walk me through what happens to the array index on each click.

**What we achieved:** Claude added a "Featured destination" box to the home page, with a **Next destination** button, and a new script, `js/featured.js`.

- The 10 destination names are stored in an array called `destinations`, in the same order as the cards.
- A variable `index` starts at `0`, the first item, because arrays start counting at 0.
- Each click runs `index = index + 1`. Then `if (index == destinations.length) { index = 0; }` sends it back to the start after the last destination.
- The box shows `destinations[index]`, and the matching card in the gallery gets a red outline (the `featured` class).

**What happens to the index on each click:** the array has 10 names, so `destinations.length` is 10 and the indexes go from 0 to 9.

| Click | `index` after `+ 1` | `if` check | Shows |
|---|---|---|---|
| Page loads | 0 | not run | Tokyo: Shibuya Crossing |
| 1 | 1 | 1 == 10? No | Tokyo: Senso-ji Temple |
| 2 | 2 | No | Kyoto: Fushimi Inari Taisha |
| … | … | No | … |
| 9 | 9 | 9 == 10? No | Mount Fuji (the last one) |
| 10 | 10 | 10 == 10? **Yes**, so index becomes 0 | Tokyo: Shibuya Crossing again |

Without the `if`, click 10 would look for `destinations[10]`, which doesn't exist (it would be `undefined`). Claude tested 11 clicks in a browser and confirmed the loop back to the first destination, and that each name matches its highlighted card. Claude also made the Next button navy so the red "See the travel ideas" button from Prompt 4 stays the main thing to click.

---

## Prompt 6

> Find one layout issue on my Japan site that shows up at a narrow screen width. Tell me what I’d look for in the browser inspector, which HTML element or CSS rule is causing it, and how I can test the smallest fix before changing the file.

**What we achieved:** Claude tested all three pages at 280px, 320px and 360px. No page scrolls sideways, but at **280px** (very narrow phones) the "Food" link in the navigation wrapped onto its own line, under "Travel Ideas" and "Culture".

- **What to look for in the inspector:** set the device toolbar to 280px wide, then hover over the `<ul>` inside `<nav>`. The `<ul>` is only 240px wide, because the header's 20px padding is taken off each side. The three `<li>` links are 87px, 52px and 36px wide, and the inspector's orange highlight shows each one has a 20px right margin.
- **The cause:** the CSS rule `nav li { display: inline-block; margin-right: 20px; }`. The **last** link also gets 20px of margin, even though nothing comes after it. 87 + 52 + 36 plus three 20px margins plus the small spaces between inline-block items adds up to just over 240px, so "Food" gets pushed to a new line.
- **Testing the fix without changing the file:** in the Styles panel, click the `+` (new style rule) button and type `nav li:last-child { margin-right: 0; }`. "Food" jumps back up beside the other links right away. Refreshing the page undoes the test, so you can try other ideas safely. Claude also tested `margin-right: 14px`, which works too but shrinks the space between all the links.
- **The fix:** after the test worked, Claude added the `nav li:last-child { margin-right: 0; }` rule to `style.css` with a comment, then rechecked 280px, 320px and 1200px. All three links stay on one line.

---

## Prompt 7

> create a published online, readme, and also help me create a github please

**What we achieved:**

- **Photo credits first:** before putting the site online, Claude added a "Photo credits" section at the bottom of each page. It lists each photo's title, photographer and license, because the photos' Creative Commons licenses require credit. Claude also removed one photo that no page used.
- **README:** Claude created `README.md` with a summary of the project, a **Getting Started** section (how to open the site and what each file is), a full feature list, and credits.
- **GitHub:** Claude created a new public repository, `swagjoker/japan-portfolio`, and uploaded the whole project: the pages, CSS, JavaScript, photos and the three `.md` files.
- **Published online:** Claude turned on GitHub Pages for the repository, so the site is live at https://swagjoker.github.io/japan-portfolio/

---

## Prompt 8

> make my Japan site have a clear typography hierarchy across the Home, Culture, and Food pages.use noto serif jp for headings and noto sans jp for body text, with fallback fonts in the shared css, make the page title the largest, section headings smaller, and captions smaller than body text. Start body text at `1rem` with a `1.6` line height, and limit long paragraphs to about `65ch` so they’re easier to read on a wide screen. Check that headings wrap naturally on mobile. Show me the CSS and explain how font choice, size, and line spacing each help the reader.

**What we achieved:**

- **Fonts:** all three pages load Noto Serif JP (bold, for headings, the logo and the featured name) and Noto Sans JP (regular and bold, for body text) from Google Fonts. In `style.css`, each font has fallbacks: headings fall back to `"Hiragino Mincho ProN", Georgia, "Times New Roman", serif`, and body text to `"Hiragino Sans", "Helvetica Neue", Arial, sans-serif`. Buttons got `font-family: inherit` because browsers don't give them the page font by default.
- **Size scale**, written as a comment at the top of the typography section:
  - Page title `h1`: 2.25rem on phones, 3.25rem from 768px
  - Section headings `h2`: 1.75rem
  - Card titles: 1.25rem
  - Body text: 1rem with `line-height: 1.6`
  - Captions and labels (photo credits, footer, "Featured destination"): 0.875rem and 0.8rem
- **Line length:** `main p` and the customs list items have `max-width: 65ch`.
- **Headings on mobile:** headings use `line-height: 1.25`, `overflow-wrap: break-word` and `text-wrap: balance`. Claude tested all three pages at 280px, 320px, 390px and 1366px with the real Noto fonts. No heading runs past the screen edge or causes sideways scrolling, and wrapped titles break into even lines ("Travel Ideas / for Japan").

**How each choice helps the reader:**

- **Font choice:** the serif headings, with their thicker and thinner strokes, look different from the plain sans-serif body text, so readers can tell titles from reading text at a glance. Both fonts were designed for Japanese, which fits the topic. The sans-serif body text stays clear at small sizes on screens.
- **Size:** each level is clearly smaller than the one above it (52px, 28px, 20px, 16px, 14px on desktop). That tells readers what's most important and lets them skim the headings before reading.
- **Line spacing:** `1.6` gives body text enough space between lines that the eye can find the start of the next line easily. Headings use a tighter `1.25` so a two-line title still reads as one unit. The 65ch limit keeps lines around 65 characters, so the eye doesn't travel too far across a wide screen.

---

## Prompt 9

> I like how the homepage turned out, but when I click over to Culture or Food, those pages feel a little unfinished. Can you use the homepage as a reference and make the spacing, margins, and alignment feel more consistent across all three pages? I also noticed the menu looks the same on every page, so could you underline the link for whichever page I’m on? Check how it all looks on a phone too, and walk me through a couple of the changes so I can explain why I made them.

**What we achieved:** Claude measured the space between every section on all three pages and found two problems:

- The intro text on Culture and Food had 58px of empty space under it inside the red bar, but Home had 30px. The intro paragraph's bottom margin was meant to make room for Home's button, and the other pages have no button.
- The gaps between sections were 50px, 30px or 40px, because each section set its own margin.

**Changes:**

1. **One spacing rule for every page:** `main > section + section { margin-top: 48px; }`. Each section's separate margin was removed, so every section is now 48px apart on all three pages.
2. **Even intro boxes:** `.intro > :last-child { margin-bottom: 0; }`. Whatever ends the intro (the button on Home, the sentence on Culture and Food) gets no extra space, so every intro has the same 30px at the bottom.
3. **Current-page underline:** each page's own link has `class="active"` and `aria-current="page"`. The CSS underlines it with a 2px line set 6px below the text.
4. **Small polish:** the footer stays at the bottom of the window even on a short page (`body` is a flex column, and `main` has `flex: 1`). The photo credit links use the site's navy instead of the browser's default blue.

Claude rechecked all three pages at 1366px, 390px and 280px. The spacing measures the same on every page, the right link is underlined on each one, the menu stays on one line, and nothing scrolls sideways.

**Why these changes help:**

- **Shared spacing rule:** when every page uses the same spacing, the site feels like one designed thing instead of three separate pages. Putting the rule in one place also means one number controls the gaps on every page.
- **Underlined current page:** visitors can see which page they're on without reading the heading. The underline uses the same color as the other links, so it marks the current page without pulling attention from the content. `aria-current="page"` also tells screen readers which page is active.
