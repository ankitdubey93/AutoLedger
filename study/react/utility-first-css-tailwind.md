# Utility-First CSS & Tailwind v4

> Utility classes trade readable markup for the elimination of an entire class of CSS problem — naming, dead rules, and specificity wars — and Tailwind v4 moves configuration out of JavaScript into CSS itself.

**Category:** React
**Introduced by:** Phase 3 — LedgerCore's first real UI: a chart-of-accounts tree, a multi-line journal entry form, a trial balance grid
**Extended by:** the 2026-12-14 dashboard redesign (fitting a page to the viewport with `dvh`, `min-h-0` and `minmax(0, 1fr)`, `@custom-variant`, and whole-row clipping with a wrapping flex column); the 2026-11-06 Warm Current redesign (remapping Tailwind's palette in `@theme`, and a fourth unlayered-rule bug); a 2026-09-03 client-only UX revision — the cascade-layer rule below bit a second time, on the new app top bar; Phase 31 — a design-token rewrite and a three-way light/dark/system theme, covered in "Theming: custom properties, `data-theme`, and the no-flash inline script" below
**Verified against:** Tailwind CSS 4.3.3, `@tailwindcss/vite` 4.3.3, Vite 8, React 19; the viewport-fit section also against Chrome (Playwright's Chromium build 1259) and Recharts 3.10.1, with the `fit`/`short` rule order read from the compiled CSS

---

## Mechanism

### What the build actually does

Tailwind is a build step that **scans source files for class-name-shaped strings** and emits CSS only for the ones it finds. It does not parse your JSX or understand your code — it runs a regex-ish extractor over the raw text.

That has one consequence worth internalising: **a class name assembled at runtime does not exist at build time.**

```tsx
<div className={`text-${color}-500`} />        // ✗ nothing to find; no CSS emitted
<div className={color === 'red' ? 'text-red-500' : 'text-sky-500'} />  // ✓ both literals present
```

Every utility must appear as a complete literal somewhere in the scanned source. This is why the codebase's type badges use a lookup object of full class strings rather than interpolating the type name.

### v4's real change: configuration in CSS

Tailwind v3 was a PostCSS plugin configured by `tailwind.config.js`, with `@tailwind base/components/utilities` directives. v4 is different in three ways:

```css
@import "tailwindcss";     /* replaces the three @tailwind directives */

@theme {
  --color-brand: #3fb950;  /* generates bg-brand, text-brand, border-brand… */
}
```

1. **One `@import`**, not three directives.
2. **`@theme` in CSS replaces `tailwind.config.js`.** Design tokens are CSS custom properties, so they exist at runtime too — readable by JavaScript and overridable per media query, which the JS config could never do.
3. **A dedicated Vite plugin** (`@tailwindcss/vite`) rather than a PostCSS pass, with the engine rewritten in Rust. There is no `tailwind.config.js` in a v4 project, and creating one does nothing.

### Cascade layers, and why the old CSS survived

The interesting mechanical detail in this codebase. Everything Tailwind ships is wrapped in cascade layers:

```css
@layer theme, base, components, utilities;
```

CSS cascade layers have a rule that surprises people: **unlayered CSS beats layered CSS**, regardless of source order or specificity. Layered styles are considered *before* unlayered ones in the cascade, so any rule outside a layer wins.

That is exactly what made adopting Tailwind safe here. The client had 431 lines of hand-written CSS driving the auth pages and the app chooser. Preflight — Tailwind's reset — zeroes margins, unstyles headings and buttons, and would normally wreck them. But Preflight lives in `@layer base`, and the existing rules are unlayered, so they win automatically. The old pages kept their styling with no changes, and new pages are built utility-first.

Without layers, adopting Tailwind into an existing stylesheet is a specificity fight resolved with `!important`.

### Unlayered CSS beat the utility again: the `.app-topbar` overrides

The same cascade-layer rule bit a second time in the 2026-09-03 UX revision, on a much smaller scale. The new `AppTopBar` component reused two existing hand-written idioms — the `.btn` class (a submit-style button) and `.muted` (a de-emphasized link) — both defined in the unlayered part of `index.css`:

```css
.btn { margin-top: 1rem; }   /* unlayered — assumes a button sits below a form field */
.muted { margin: 0.375rem 0 0; }
```

Those margins make sense in a vertical form, which is where both classes originated. Inside the top bar's horizontal flex row, they just pushed the button and the email link out of vertical alignment. The obvious-looking fix — add `mt-0` as a Tailwind utility on the button — **does nothing**, for the identical reason Preflight can't break the old pages: `.btn`'s margin rule is unlayered, and unlayered CSS always beats layered CSS, so a Tailwind utility (layered, by construction) cannot override it no matter how specific it looks in the markup.

The correct fix is another unlayered rule, scoped to where the override is actually needed:

```css
.app-topbar .btn { margin-top: 0; }
.app-topbar .muted { margin: 0; }
```

This is unlayered CSS beating unlayered CSS on ordinary specificity (`.app-topbar .btn` outscores `.btn`), which behaves exactly like CSS did before layers existed — the layer mechanism only changes the outcome when a layered and an unlayered rule collide. `!important` was never the right tool here: it would have worked, but it's a one-way ratchet — the next unlayered rule that needs to win over *this* one now needs `!important` too, and the codebase accumulates a specificity arms race instead of a small, scoped, readable override.

The same change also **deleted** a rule that existed only because component boundaries were expressed as a CSS selector instead of a routing fact: `.app-main:has(.app-shell) { max-width: 90rem; }` widened the content column specifically when an app's shell was mounted inside it, detected via `:has()` rather than any explicit signal. Once `AppFrame` stopped rendering inside `.app-main` at all — see the routing note's "Where chrome is mounted is a routing decision, not a CSS one" — the selector could no longer match anything, and removing it was the correct response, not leaving a dead rule for the next reader to puzzle over. `:has()` standing in for "is a particular component mounted here" is a sign the real answer belongs in the component tree, not the stylesheet; this is the same lesson as the cascade-layer fix, from the other direction.

**A third time, and the widest (2026-09-29): element selectors on headings.** `index.css` still had unlayered `h1 { … }` and `h2 { font-size: 0.8125rem; text-transform: uppercase; color: var(--muted); … }` — the small grey label style for a card's section heading. Being *element* selectors, they applied to every heading in the app, and being unlayered, they beat every utility. So the 48 page titles written `<h2 className="text-lg font-semibold m-0">` never got `text-lg`: every page title in the product, "Invoices" included, rendered as the tiny uppercase label. Nobody noticed in tests (Vitest runs with `css: false`, so jsdom never applies a stylesheet); it was caught from a screenshot. The table rules had hit the same trap before and were already moved into `@layer base`; the headings had been missed.

Moving them into `@layer base` was necessary but not sufficient. A layered `h2 { text-transform: uppercase; color: muted }` would still apply to a page title, because `text-lg font-semibold` sets size and weight but says nothing about case or colour; the titles would become large, uppercase and grey. The rule that matches how the markup is actually written is **`h2:not([class])`**: a bare `<h2>` is a section label, and an `<h2>` that carries classes is styling itself and only inherits the margin reset. Every classed `h2` in the codebase (48 page titles, 18 section titles) was checked to confirm none relied on the label look. A text-level regression test (`stylesheetLayers.test.ts`) now fails if a heading element rule reappears outside the layer.

The general lesson, now learned three times: **unlayered element selectors are the dangerous ones.** An unlayered *class* rule only ambushes markup that opts into that class. An unlayered *element* rule ambushes everything, and in a utility-first codebase that means silently overriding the utilities on every instance of that element.

### Theming: custom properties, `data-theme`, and the no-flash inline script

Phase 31 replaced the original seven-token dark palette with about twenty tokens (surfaces, borders, text, an accent scale, status colours, radii, shadows) and added a person-chosen theme on top of the OS preference this codebase already followed. The mechanism is three selectors carrying the **same variable names**, so every class and every `bg-[var(--panel)]` arbitrary value stays theme-agnostic — nothing in a component's JSX ever branches on which theme is active:

```css
:root { --bg: #0b0d12; /* … dark, the unconditional fallback */ }

:root[data-theme="light"] { --bg: #f6f7fa; /* … forced light */ }

@media (prefers-color-scheme: light) {
  :root:not([data-theme="dark"]) { --bg: #f6f7fa; /* … "system", only when the OS prefers light */ }
}
```

`data-theme` is an HTML attribute the app sets, not a CSS feature by itself — it exists so a plain attribute selector can carry an explicit choice that the `@media` block, which only ever reflects the OS, structurally cannot express. Specificity between the two blocks never actually has to be adjudicated: **the second and third rules never both apply to the same element**, because the media-query block explicitly excludes `[data-theme="dark"]` from its own selector (`:root:not([data-theme="dark"])`), so a person who has chosen "light" matches the plain `[data-theme="light"]` rule regardless of what the OS reports, and a person who has chosen "dark" is excluded from the `@media` block entirely and falls through to `:root`'s own dark defaults. "System" is modelled as the *absence* of the attribute (and the absence of a localStorage key) rather than a third written value — `:root`'s bare declarations plus the `@media` block already cover it with zero JavaScript once no attribute is present.

The remaining problem is timing: React doesn't run until after the browser has already parsed the `<head>` and started painting, so if `data-theme` were only set by a `useEffect`, a person who chose "light" in a previous visit would see one dark frame before React corrects it — a flash of wrong theme, structurally identical to a flash of unstyled content. The fix is the same class of trick as an SSR hydration guard: a **synchronous inline `<script>` in `index.html`, before any stylesheet or bundle loads**, that reads the same localStorage key and sets the same attribute:

```html
<script>
  try {
    var theme = localStorage.getItem('autoledger.theme');
    if (theme === 'light' || theme === 'dark') document.documentElement.setAttribute('data-theme', theme);
  } catch (e) { /* ignore — the @media fallback still applies */ }
</script>
```

`ThemeContext`'s `ThemeProvider` is the only thing that writes `data-theme` and the localStorage key *after* mount; the inline copy above is not a duplicate to keep in sync so much as a one-time bridge across the gap where React hasn't run yet. Both reads are wrapped in `try/catch` for the same reason: `localStorage` can throw (private browsing in some engines, blocked storage, a full quota), and the correct behaviour on a throw is "fall through to the `@media` block", not a crashed page.

One more mechanical point worth knowing: `color-mix(in srgb, #7c6cf6 16%, transparent)` is how the "soft" status backgrounds (`--good-soft`, `--bad-soft`, `--accent-soft`) are derived from the same hex a component also uses at full opacity, instead of hand-picking a second hex per token per theme. `color-mix()` runs at *paint* time against whatever `--accent` currently resolves to, so redefining `--accent` under `[data-theme="light"]` automatically redefines every `-soft` token derived from it — one override cascades into a whole family of derived colours, rather than needing its own three-selector duplication.

### The trade the utilities make

Utility-first is not "inline styles with extra steps" — inline styles cannot do hover, focus, media queries, or dark mode, and do not dedupe. What it actually trades:

**Gained:** no naming (the hardest part of CSS); no dead rules, because deleting a component deletes its styles; no specificity escalation, since every utility has identical specificity; styles are colocated with markup, so changing one component cannot break another; the output is bounded by the number of *distinct* utilities used, not by codebase size.

**Lost:** markup is noisy. A styled table row can carry a dozen classes, and reading the JSX is harder than reading a class name that says what the thing *is*. The repeated-markup problem is real too — the answer is extracting a React component, not a CSS class, which is the same abstraction boundary you already had.

---

## Why we chose it here

| Option | Trade-off | Verdict |
|---|---|---|
| Extend the existing hand-written `index.css` | Zero dependencies, consistent with Phases 0–2 | Rejected — a data-dense enterprise UI is where 431 lines becomes 2,000 and the naming problem dominates |
| **Tailwind v4 + `lucide-react`** | Noisy markup; two dependencies | **Chosen** |
| CSS Modules | Scoped, no new vocabulary | Rejected — solves collisions, not naming or dead rules |
| CSS-in-JS (styled-components, Emotion) | Dynamic styles, colocation | Rejected — runtime cost and a React 19 / RSC story that is still unsettled |
| A component library (MUI, Chakra) | Fastest to a polished UI | Rejected — the point of this project is demonstrating the engineering, and a component library makes the UI someone else's work |

`lucide-react` came along because the alternative is inline SVG in the JSX, and it tree-shakes per icon.

---

### Remapping the palette instead of rewriting the pages (2026-11-06)

About 200 status badge classes were written `bg-amber-500/10 text-amber-400 ring-amber-500/20`. Those fixed shades were chosen for a dark background and were unreadable in light mode. A codemod could have replaced them, but `@theme` was a one-place fix:

```css
@theme {
  --color-amber-400: var(--warn-ink);
  --color-amber-500: var(--warn);
}
```

v4 emits every theme colour as a custom property and each utility reads it: `text-amber-400` is `color: var(--color-amber-400)`, and `bg-amber-500/10` is a `color-mix()` over `var(--color-amber-500)`. So pointing the theme variable at our own token changes all those utilities, in both themes, with the opacity modifiers still working. The cost is honesty of naming: `text-amber-400` no longer means Tailwind's amber 400. It is acceptable here because the family means "warning" everywhere it is used, and the mapping is documented where it is defined.

### A fourth unlayered-rule bug: `dl` and `.grid`

The redesign found the same trap twice more. An unlayered `dl { display: grid }` beat `flex flex-col` on every definition list, which is why the dashboard's rows ran sideways. An unlayered `.grid { grid-template-columns: ... }` collided with Tailwind's own `grid` class and beat every `grid-cols-*` written beside it, so tiles ignored their column counts. Both moved into layers (`base`, `components`), so utilities win and the bare defaults still apply where nothing competes.

### When an unlayered rule is the right tool (2026-11-06)

Everything above warns about unlayered CSS beating utilities. Form fields used that deliberately. Field edges were 1.2:1 against the page, and more than 30 pages each carried a copy of the same classes asking for the faint border, so no single edit could reach them. An unlayered `input, select, textarea` rule overrides them all and catches fields written later. The same power that caused four bugs needs an explicit way out, so a field that truly has no box, like the command palette's, carries `.input-bare`. A test reads the tokens out of `index.css` through Vite's `?raw` import and computes the WCAG ratio, because jsdom does not apply this stylesheet and could never catch the regression.

### Fitting a page to the viewport without measuring it (2026-12-14)

The dashboard redesign asked for a page that never scrolls on a desktop or laptop: about 4,000px of stacked cards cut down to one screen. That is a height budget, and the obvious way to enforce one is to measure it in JavaScript: read `window.innerHeight`, subtract what sits above, and set a height. It was rejected because it renders twice (once to measure, once with the result), it has to re-run on every resize, banner dismissal and font load, and the first paint can be wrong. The budget is plain CSS instead, as a chain of four rules. Each fails without the next.

1. **The shell is exactly one screen tall.** `AppShell` becomes `h-dvh overflow-hidden flex flex-col` on the dashboard only (`useIsDashboard()`, a `useMatch('/')`). `dvh` rather than `vh`, because on mobile browsers `100vh` is the height with the toolbar *hidden*, so a `100vh` page is taller than what you can see. `dvh` tracks the visible viewport.
2. **Every flex ancestor gets `min-h-0`.** A flex item's default `min-height` is `auto`, which for a flex item resolves to its content's min-content height. So even with `flex: 1`, a column won't shrink below its content: it overflows the shell instead of fitting. `min-h-0` lets it shrink to the space it is given. This is the one people forget.
3. **Grid tracks are `minmax(0, 1fr)`, not `1fr`.** `1fr` is shorthand for `minmax(auto, 1fr)`, and that `auto` minimum is, again, the content's min-content size. A chart wanting 260px would stretch its row past the budget. `minmax(0, 1.25fr) minmax(0, 1fr)` splits whatever height exists, 5:4, whatever is inside.
4. **The chart fills its cell.** Recharts' `ResponsiveContainer height="100%"` measures its parent, which only has a definite height because steps 1–3 gave it one.

**When the screen is too small to fit.** That's a media query, not code: Tailwind v4's `@custom-variant fit (@media (min-width: 64rem) and (min-height: 40rem));` in `index.css` defines a `fit:` prefix, so every rule above is written `fit:h-dvh`, `fit:min-h-0` and so on. Below 1024×640 (a phone, a tablet, a squashed window) none of them apply and the page stacks and scrolls normally. A second variant, `short:` (up to 832px tall), tightens padding on laptops. It is declared after `fit`, because Tailwind orders custom variants by declaration, so where both match, `short:` wins.

**Showing whole rows, never half of one.** A list in a fixed-height card that has more rows than fit gets cut mid-row by `overflow: hidden`. The trick used for Recent activity, Business health and the aging legend: make the list a column flex container that wraps (`flex flex-col flex-wrap h-full overflow-hidden`), with every row full width. A row with no room left in the column wraps into a second column, entirely outside the card, and is clipped away whole. Fewer rows on a shorter screen, and none of them cut, with no measuring.

**Three bugs this layout hit:**
- **`p-4` did nothing on a card.** `.card` sets its padding in an unlayered rule, and no utility can beat an unlayered rule (see above). The dashboard's tighter cards use a `.card--compact` class, with the laptop padding in a matching media query.
- **The collapsed sidebar's flyouts were hidden behind the page.** `position: sticky` always creates a stacking context, so the flyout's `z-30` only counted *inside* the sidebar. The page's cards come later in the DOM and have `transform` animations (their own stacking contexts), so they painted over it. The fix is a `z-index` on the sticky sidebar itself.
- **The rail could not be `overflow-x: hidden` with flyouts.** CSS cannot have one axis `hidden` and the other `visible`: if either axis isn't `visible`, the other computes to `auto`. So a rail with `overflow-x: hidden; overflow-y: auto` clips anything positioned outside it, flyouts included. The collapsed rail (now eight section icons, not forty page icons) is short enough to need no scroll, so it has no overflow rule at all.

## Where it lives in this codebase

- `client/vite.config.ts` — `tailwindcss()` in the plugins array; **there is no `tailwind.config.js`**
- `client/src/index.css` — `@import "tailwindcss";` as the first line, followed by the pre-existing unlayered rules that still drive the older pages
- `client/src/Pages/` — `AccountsPage`, `JournalEntryPage`, `TrialBalancePage`, all utility-first
- Colours are referenced as `bg-[var(--panel)]` and `text-[var(--muted)]` — arbitrary-value syntax reaching the *existing* custom properties, so the new pages inherit the established dark/light palette rather than introducing a second one

---

## Gotchas

- **Dynamically constructed class names produce no CSS.** `` `text-${color}-500` `` emits nothing. Use complete literals in a lookup map.
- **There is no `tailwind.config.js` in v4.** Creating one is silently ignored; configure with `@theme` in CSS.
- **Unlayered CSS beats layered CSS.** Load-bearing here — it is why Preflight did not break the old pages. It also means a stray unlayered rule will silently override a utility.
- **Preflight is opinionated.** It removes default heading sizes, list markers and button styling. Expect unstyled-looking output until utilities are applied.
- **`@apply` is a trap in bulk.** It recreates the naming and dead-rule problems the utilities removed. Extract a component instead.
- **Arbitrary values need no spaces**: `bg-[var(--panel)]`, not `bg-[var( --panel )]`.
- **Class order does not matter** — output order is determined by Tailwind, not by the order in the attribute. `p-2 p-4` is not "last wins"; use a conditional.
- **A Tailwind utility cannot beat an unlayered rule, ever, regardless of how specific the utility looks.** `mt-0` does not override an unlayered `.btn { margin-top: 1rem }`, no matter how the class list is ordered or how many utilities are stacked. The fix is a scoped unlayered override, not `!important` and not more utilities.
- **`window.matchMedia` does not exist in jsdom.** Calling it unconditionally inside `ThemeProvider` passes every real browser and fails every test with `TypeError: window.matchMedia is not a function` — the fix is a capability check (`typeof window.matchMedia === 'function'`) before calling it, everywhere it's called, not just once. This is the same class of gap as `window.confirm` in [accessible-dialogs-and-focus.md](accessible-dialogs-and-focus.md) — jsdom implements the DOM, not the full browser platform, and both bugs only show up by actually running the test rather than reading the code.
- **The inline theme script and `ThemeProvider` must agree on exactly one storage key and exactly one attribute contract**, or the page flashes the theme it was supposed to prevent flashing. They are two independent pieces of code (one is not generated from the other) — a rename of `autoledger.theme` in one place and not the other is a silent regression with no type error to catch it.
- **`color-mix()` composes with custom properties, but not across an unrelated cascade boundary.** A `-soft` token only tracks its base colour automatically because both are defined together, under the same selectors, for the same theme. Defining `--accent` under `[data-theme="light"]` but leaving `--accent-soft`'s `color-mix()` call only under `:root` would make the "soft" variant silently keep resolving the dark accent.

---

## Interview Q&A

**Q: You said unlayered CSS is a trap. Why did you use it for form fields?**
A: Because the trap is the behaviour I wanted. Over 30 pages had hard-coded the same faint border utility, measuring 1.2:1 against the 3:1 that WCAG 1.4.11 asks of a control. One unlayered rule corrected all of them and every future field, with an opt-out class for the one field that legitimately has no box. The better long-term shape is a single shared field component, but that is a much larger refactor than the problem needed. I guarded it with a test that computes the contrast ratio from the tokens themselves.

**Q: You need to change 200 hard-coded colour utilities. Codemod or theme override?**
A: Here, a theme override. Tailwind v4 exposes each colour as a custom property that the utilities read, so redefining `--color-amber-400` in `@theme` to point at a semantic token fixes every use in one place, keeps opacity modifiers working through `color-mix`, and follows the theme at runtime. The trade-off is that the class name now lies a little. I would pick a codemod if the same family were used with several meanings, because one mapping could not serve them all.

**Q: Why did `grid-cols-4` have no effect on an element with `class="grid grid-cols-4"`?**
A: We had our own unlayered `.grid` rule setting `grid-template-columns`, sharing a name with Tailwind's utility. Tailwind's utilities live in a cascade layer, and unlayered CSS beats layered CSS regardless of specificity or order, so ours always won. Moving our rule into `@layer components`, which comes before `utilities`, made it a default the utility can override.

**Q: How does Tailwind actually generate CSS?**
A: It's a build step that scans source files for strings that look like class names and emits CSS only for the ones it finds — so the output is bounded by the number of distinct utilities you actually use, not by the size of the codebase. It doesn't parse the JSX or understand the code; it's essentially a text extractor. The important consequence is that a class name assembled at runtime doesn't exist at build time, so `` `text-${color}-500` `` produces no CSS at all. Every utility has to appear as a complete literal somewhere in the scanned source, which is why conditional styling uses a lookup of full class strings.

**Q: What changed in v4?**
A: Three things. Configuration moved from `tailwind.config.js` into CSS via `@theme`, so design tokens are real CSS custom properties — which means they exist at runtime, readable from JavaScript and overridable per media query, which the JS config could never do. The three `@tailwind` directives collapsed to one `@import "tailwindcss"`. And it ships a dedicated Vite plugin with the engine rewritten in Rust instead of running as a PostCSS pass. In practice: no config file, one import line, one plugin.

**Q: You adopted Tailwind into a codebase with 431 lines of existing CSS. How did you avoid breaking it?**
A: Cascade layers did it for me, though I checked before relying on it. Everything Tailwind ships is inside `@layer theme, base, components, utilities`, and CSS has a rule that unlayered styles beat layered ones regardless of source order or specificity. The existing stylesheet is unlayered, so it automatically wins over Preflight's resets — the old auth and chooser pages kept their styling with no changes at all. That let me adopt it additively: new LedgerCore pages are utility-first, old pages untouched, no big-bang restyle and no `!important`. I also referenced the existing CSS custom properties from the utilities with arbitrary-value syntax, so the new pages inherit the established palette instead of introducing a second one.

**Q: What's the honest downside?**
A: The markup gets noisy — a styled table row can carry a dozen classes, and reading it is genuinely harder than reading a semantic class name that says what the thing is. I don't think the usual rebuttal ("it's colocated, you get used to it") fully answers that; it's a real cost you're paying for something else. What you're buying is that naming disappears, dead CSS disappears because deleting a component deletes its styles, and specificity wars disappear because every utility has the same specificity. On a project where I'm the only person writing CSS and the UI is data-dense, that trade is worth it. On a team with a dedicated designer working in CSS, I'd think harder.

**Q: You added `mt-0` to remove a component's top margin and nothing changed. Why?**
A: Almost certainly a layered-versus-unlayered collision, not a specificity problem in the usual sense. Every Tailwind utility lives inside `@layer utilities`, and CSS cascade layers have a rule most people don't expect: unlayered CSS beats layered CSS unconditionally, regardless of selector specificity or source order. If there's a hand-written, unlayered rule somewhere setting that margin — which is exactly the situation in this codebase, where the pre-Tailwind stylesheet is deliberately unlayered so Preflight can't break it — no utility can win against it, no matter how many you stack or how you order them. The fix is another unlayered rule, scoped to the actual component (`.app-topbar .btn { margin-top: 0 }`), not `!important` and not fighting it with more utilities.

---

**Q: Every page title in your app rendered as a small grey label, and no test failed. What happened, and how did you fix it?**
A: The stylesheet had an unlayered `h2` rule for card section labels: small, uppercase, grey. Tailwind puts all its utilities in a cascade layer, and unlayered CSS always beats layered CSS regardless of specificity. So `text-lg font-semibold` on every page-title `h2` lost to that element rule. Tests didn't catch it because the component tests run in jsdom with CSS disabled; I found it from a screenshot. Moving the rule into `@layer base` let utilities win again, but it wasn't enough on its own: the title would still inherit the uppercase and grey, because `text-lg` doesn't set case or colour. So I scoped the label style to `h2:not([class])`. A bare `h2` is a section label; an `h2` with classes is styling itself. I checked every classed `h2` in the codebase first to make sure none depended on the label look, and added a test that reads the stylesheet as text and fails if a heading rule appears outside the layer again.

**Q: How does the light/dark/system theme toggle actually work under the hood?**
A: Three CSS selectors share the same custom-property names. `:root` holds the dark palette as the unconditional fallback. `:root[data-theme="light"]` holds an explicit override that wins whenever that attribute is present, regardless of the OS. And `@media (prefers-color-scheme: light) { :root:not([data-theme="dark"]) { ... } }` covers "system" — it only fires when the OS prefers light *and* the person hasn't explicitly forced dark. "System" itself is never a written value anywhere; it's modelled as the absence of the attribute and the absence of a stored preference, so the plain `:root` defaults plus that one `@media` block already produce the right result with no JavaScript branching. A `ThemeProvider` in React just decides which of those three states to be in and sets or clears the attribute — the actual repainting is CSS resolving custom properties, not React re-rendering styled components.

**Q: The theme is read from localStorage, but React doesn't run until after the page starts loading. How do you avoid a flash of the wrong theme?**
A: The same trick used for hydration flashes generally: a synchronous inline `<script>` in `index.html`, placed before any stylesheet or the React bundle loads, that reads the same localStorage key and sets the same `data-theme` attribute React will later manage. By the time the browser paints anything, the attribute is already correct, so there's nothing to flash. `ThemeProvider`'s job after that is just to keep the attribute in sync as the person changes their choice — it's not the thing preventing the initial flash, the inline script is.

**Q: Why wrap the inline script's localStorage read in try/catch?**
A: Because `localStorage` isn't guaranteed to be available or writable — some browsers throw on access in private/incognito mode, and it can also throw on quota. A crash in an inline `<head>` script would break the entire page before React even has a chance to run. The correct behaviour on a throw is to do nothing and let the CSS `@media` fallback apply, which is exactly what an empty catch block does here — silence is the fallback, not a bug being swallowed.

**Q: `useTheme()` in this codebase returns a working default instead of throwing when there's no `<ThemeProvider>` above it — most of this project's other contexts throw. Why the different choice here?**
A: Because of who calls it. `useOrg()` and `useAuth()` are read by page-level components that only ever render inside the full provider tree, so a throw is a real bug signal. `useTheme()` is read by shared shell components — the top bar's theme-toggle menu — that a lot of existing tests mount directly, without wrapping every one of them in a `<ThemeProvider>`. Throwing there would mean touching dozens of unrelated test files just to satisfy a context that has an obviously safe default (`system`, with a no-op setter) — the same value the CSS already renders with zero JavaScript. The rule isn't "contexts should never throw," it's "throw when a missing provider is actually a bug you want surfaced, and default when the value is genuinely optional and the alternative is spurious test churn."

**Q: You gave a column `flex: 1` inside a 100dvh flex container, and the page still scrolled. Why?**
A: A flex item's `min-height` defaults to `auto`, which resolves to the content's min-content height, so `flex: 1` can grow the item but can't shrink it below its content. The column overflows the container instead of fitting. Every flex ancestor between the fixed-height shell and the content needs `min-height: 0` (`min-h-0`). It's the most common reason a "fill the remaining height" layout fails, and the fix is one declaration per level.

**Q: What's the difference between `grid-template-rows: 1fr 1fr` and `minmax(0, 1fr) minmax(0, 1fr)`?**
A: `1fr` is `minmax(auto, 1fr)`, so each row is at least as tall as its content's min-content size, and only the leftover space is shared by fraction. A row holding a chart that wants 260px is at least 260px, and the grid outgrows its container. `minmax(0, 1fr)` drops that minimum, so the rows split the container's height exactly and their content has to fit. You use it when the container's size is the constraint, and plain `1fr` when the content's is.

**Q: Why not measure the available height in JavaScript and set it?**
A: It renders twice (measure, then apply), it has to re-run on resize, on a banner being dismissed, and on fonts loading, and the first paint can be wrong. In CSS the browser resolves the same arithmetic during layout, before paint, in one pass. JS measuring is right when the answer depends on something CSS can't express, like "how many of these rows fit, so I can say '+3 more'". Here a wrapping flex column clips the rows that don't fit, whole, so CSS was enough.

**Q: `100vh` or `100dvh` for a full-screen layout?**
A: `dvh`. On mobile browsers `100vh` is the viewport height with the browser's toolbar *collapsed*, so with the toolbar showing, a `100vh` page is taller than the visible area and the bottom is hidden. `dvh` (dynamic viewport height) follows the toolbar as it shows and hides. `svh` and `lvh` are the fixed smallest and largest. In this app the fixed-height layout only applies on desktop-sized screens anyway (the `fit:` variant), so `dvh` mostly matters for a desktop browser window being resized.

**Q: A dropdown inside a sticky sidebar opened behind the page content, despite `z-index: 30`. Why?**
A: `position: sticky` always creates a stacking context, so the dropdown's `z-index` is compared only with things *inside* the sidebar. The sidebar itself, with no `z-index`, sits in the page's stacking order, and the page's cards come later in the DOM with `transform` animations (their own stacking contexts), so they paint over the whole sidebar and the dropdown with it. The fix is a `z-index` on the sidebar, the element that created the context, not a bigger one on the dropdown.

## Follow-ups they'll dig into

- *"How do you handle repeated markup?"* Extract a React component, not an `@apply` class. `@apply` recreates the naming and dead-rule problems in a new syntax.
- *"How does dark mode work?"* This codebase does it with CSS custom properties redefined under `prefers-color-scheme`, which the utilities reach through arbitrary values — so one palette definition serves both.
- *"What about unused CSS in production?"* There is none by construction: only scanned utilities are emitted. The Phase 3 build's CSS is ~20 kB, ~5 kB gzipped.
- *"Would you use it on a design-system team?"* Probably as the implementation layer beneath named components, so consumers get `<Button variant="primary">` and the utilities stay internal.

---

## See also

- [react-foundations.md](react-foundations.md)
- [typescript-build-and-dev-tooling.md](../tooling/typescript-build-and-dev-tooling.md) — where the Vite plugin runs
- [routing-nested-and-dynamic-segments.md](routing-nested-and-dynamic-segments.md) — the routes these pages mount under
