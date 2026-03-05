
# Dynamic FAQ Accordion Component

A lightweight, accessible, framework‑free FAQ accordion you can drop into any web page. Built with semantic HTML, CSS variables, and vanilla JavaScript.

## ✨ Features
- Dynamic rendering from a JavaScript array (no hard‑coded markup)
- Single‑open accordion with smooth height transitions
- Keyboard accessible (Tab/Enter/Space; optional Arrow navigation)
- ARIA attributes (`aria-expanded`, `aria-controls`) and labeled regions
- Search (filters by question, answer, and tags)
- Expand All / Collapse All controls
- Dark mode toggle using CSS custom properties + `localStorage`

## 📁 Project Structure
```
/faq-accordion/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 🧩 How it Works (Data → DOM)
All FAQ content lives in a JS array of objects in `script.js`:
```js
const faqs = [
  { question: 'How do I reset my password?', answer: '...', tags: ['account','security'] },
  // ...
];
```
At startup (`DOMContentLoaded`), `renderFAQs()` builds the markup for each item and injects it into the `#faq` section. Click/keyboard events are attached to each question button. Only one item is open at a time (unless using **Expand all**).

## 🔧 Key JavaScript Modules
- `renderFAQs(list)`: Renders items and wires up events
- `toggleFAQ(itemEl)`: Opens the selected item (and closes others in single‑open mode)
- `closeAllFAQs()`: Collapses all items
- `filterFAQs(query)`: Returns a filtered array used by search
- `expandAll()` / `collapseAll()`: Multi‑open utilities for bulk actions
- `initializeTheme()` / `toggleTheme()`: Light/Dark theme management

### Accessibility Techniques
- The question is a native `<button>` (so Enter/Space work by default)
- Uses `aria-expanded` on the button, and `aria-controls` to link to the answer panel
- Answer container uses `role="region"` and `aria-labelledby` referencing the question button
- Visible focus styles for keyboard users

## 🎨 Styling & Animations
- Palettes defined with CSS variables on `:root`; dark theme overrides via `[data-theme="dark"]`
- Smooth open/close using `max-height` transitions; JS writes `scrollHeight` for buttery animation

## 🧪 Embedding in Another Project
1. Copy `index.html` snippets (the **toolbar** and the empty `#faq` section),
2. Include `style.css` in your page `<head>`,
3. Include `script.js` with `defer` before the closing `</body>`,
4. Replace the `faqs` array in `script.js` with your content (or fetch from an API),
5. (Optional) Customize colors by overriding the CSS variables.

**Minimal host markup required:**
```html
<header>...toolbar...</header>
<main>
  <section id="faq" data-behavior="single-open" aria-labelledby="faq-heading">
    <h2 id="faq-heading" class="visually-hidden">Frequently Asked Questions</h2>
  </section>
</main>
```

## 🧰 Dev Notes
- No external dependencies; works offline
- Tested in modern evergreen browsers
- If you need multiple FAQ widgets on one page, scope selectors to a container, or convert functions into a factory pattern

## 📄 License
MIT — use and modify freely.
