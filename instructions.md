# PRD: Interactive Bookshelf Portfolio

## 1. Overview
A personal web developer portfolio for **Matheus**, presented as a cozy wooden bookshelf that fills almost the whole screen. Five books, each covering one area of his life. Hovering a book pulls it slightly out, as if someone is about to take it. Clicking takes it off the shelf, centers it and opens it into a two-page spread.

**Audience:** recruiters, engineering teams and internship programs.
**Goals:** be memorable, while keeping every piece of information quick to reach and readable.
**Non-goals (v1):** blog, CMS, backend, database, authentication, 3D engine (Three.js).

## 2. Tech stack
| Concern | Choice |
|---|---|
| Framework | Next.js (latest stable, App Router) |
| UI | React + TypeScript (strict) |
| Styling | Tailwind CSS (latest stable) |
| Animation | Motion (formerly Framer Motion): package `motion`, import from `motion/react` |
| 3D effect | CSS 3D transforms (`perspective`, `transform-style: preserve-3d`) |
| i18n | `next-intl` |
| Hosting | Vercel |

Check the current official docs for each library's setup before coding, since APIs and file conventions change between major versions.

## 3. The books
| # | Book | Left page | Right page |
|---|---|---|---|
| 1 | About me & contact | Photo, short bio, location, languages | Email, GitHub, LinkedIn, résumé download |
| 2 | Education | Computer Science, UFPR | Technical high school in informatics, IFC |
| 3 | Professional experience | Current: Front-End Developer, G&S Agro Informática | Previous: Mindtech, Bellosoft, United Idiomas |
| 4 | Projects & skills | Featured projects (description, stack, links) | Skills grouped by category |
| 5 | Off the record (fun) | Hobbies and curiosities | An easter egg or mini interaction |

Both pages of every spread must carry content. Do not invent facts, dates, links or metrics: use clearly marked `TODO` placeholders.

## 4. Experience and interactions

### 4.1 States
`shelf` → `hovering` → `taking` → `open` → `returning` → `shelf`

Only one book can be out at a time. Ignore new clicks while a transition is running.

### 4.2 Shelf
- Fills about 90% of the viewport height and width, with no page scroll on desktop.
- Books differ in height, thickness, color and spine detail. Each spine shows its translated title.
- A few small props (plant, lamp, bookends) may fill empty space. They must not look clickable.
- A short translated hint ("Pick a book") that disappears after the first opening.

### 4.3 Hover / keyboard focus
- The book moves toward the viewer and tilts slightly from its top edge, like a finger pulling it out.
- Spring animation, quick (about 200 ms), with a deeper shadow. Neighbors stay still.

### 4.4 Click
1. The book slides fully out of the shelf.
2. It travels to the center of the screen and rotates from spine view to front cover.
3. The cover swings open on its hinge, revealing the two-page spread.
4. The shelf behind dims.

Total duration: about 1 to 1.3 s. Use Motion shared layout (`layoutId`) or measured positions so the book starts exactly from its slot. Its slot stays empty while it is out.

### 4.5 Open book
- Two-page spread with a center gutter and paper texture.
- Close with a close button, the `Esc` key or a click outside. The animation runs in reverse and the book returns to its slot.
- If content doesn't fit, add page navigation with a page-turn animation. Never shrink text below readable size.

## 5. Visual direction: cozy realistic wooden library
- **Palette:** walnut `#3B2418`, oak `#8A5A34`, lamp amber `#E3A857`, paper `#EFE3C8`, ink `#2A1E17`, plus deep book colors (bottle green `#1F4D3A`, oxblood `#6E2326`, navy `#1E2F4F`, mustard `#B8862B`, plum `#4B2D47`).
- **Light:** one warm light source from above; consistent shadows and depth on shelf boards.
- **Materials:** wood grain, cloth or leather covers, gilded spine lettering. Prefer CSS gradients and small optimized textures (WebP/AVIF).
- **Type:** one characterful serif for spines and headings, one highly readable serif for page text, loaded with `next/font`. Both must cover Portuguese and Spanish accents.
- **Restraint:** the books are the only strong motion on the page.

## 6. Internationalization
- Locales: `pt-BR`, `en`, `es`.
- Routes: `/pt-BR`, `/en`, `/es`. Detect the browser language on first visit; fall back to `en`.
- A language switcher that is always visible, including while a book is open, and keeps the same book open after switching.
- All text lives in `messages/{locale}.json`, including `aria-label`s and metadata. No hardcoded strings in components.
- All three files have identical keys.

## 7. Responsive design
- **Desktop:** as described above.
- **Tablet:** scaled shelf, same interactions.
- **Mobile (portrait):** larger touch targets (at least 44 px wide). No hover: a single tap takes and opens the book. A spread doesn't fit, so show the two pages stacked in one scrollable view.

## 8. Accessibility
- Each book is a real `<button>` with a translated accessible name. Tab moves between books; Enter or Space opens.
- The open book is a modal dialog: trap focus, close on `Esc`, return focus to the original book.
- Honor `prefers-reduced-motion`: replace 3D movement with a short fade.
- WCAG AA contrast. All page content is real HTML text, never baked into images.

## 9. Performance and SEO
- Animate only `transform` and `opacity`; aim for 60 fps.
- Lighthouse 90+ in all categories.
- Lazy-load images inside books.
- Book content must be present in server-rendered HTML for search engines, in an accessible form.
- Translated title and description, Open Graph image, `hreflang` links.

## 10. Suggested structure
```
src/
  app/[locale]/{layout,page}.tsx
  components/
    Bookshelf.tsx
    Book.tsx
    OpenBook.tsx
    LanguageSwitcher.tsx
    pages/          # one component per book
  data/books.ts     # id, colors, size, order, links
  i18n/
messages/{pt-BR,en,es}.json
public/textures/
```
Keep structural data in `books.ts` and translated text in `messages/`. Adding a sixth book should not require changing animation code.

## 11. Milestones
Complete one at a time and wait for my review before the next.

1. Project setup, i18n routing and language switcher.
2. Static responsive bookshelf with five books.
3. Hover and focus pull-out.
4. Take, open, close and return animations. Prototype with one book first.
5. Page content for all five books in three languages.
6. Mobile, accessibility and reduced motion.
7. Visual polish, performance, SEO and deploy.

## 12. Acceptance criteria
- [ ] Five books on a shelf filling almost the whole screen
- [ ] Hover and focus pull a book slightly out
- [ ] Click takes the book, centers it and opens a two-page spread
- [ ] Closing returns it to its exact slot
- [ ] All content available in pt-BR, en and es
- [ ] Fully usable with keyboard and on mobile
- [ ] Reduced motion respected

## 13. Instructions for the coding agent
- Read this whole document, then propose a plan for milestone 1 before writing code.
- Ask when something is ambiguous instead of assuming.
- Keep components small and typed; add no dependencies beyond those listed without asking.
- Run lint, type check and build at the end of each milestone.

## 14. Content to provide (TODO)
- Photo, bio, contact links and résumé (ideally one per language)
- Course dates and highlights
- Role descriptions and periods for each job
- 3 to 5 projects with links and screenshots
- Skills list
- Content for the fun book