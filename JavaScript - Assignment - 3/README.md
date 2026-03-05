
# Smart To‑Do List App (Filters & Stats)

A clean, responsive to‑do app built with **vanilla HTML, CSS, and JavaScript**. It supports adding, completing, deleting, **filtering (All/Completed/Pending)**, live **analytics**, inline editing, **localStorage persistence**, and a **light/dark theme toggle**.

> This project follows the provided specification (features, data handling, DOM manipulation, events, functions, filtering, and UX expectations). It uses an **array of objects** for tasks, **Date.now()** for IDs, and modular functions like `renderTasks()`, `addTask()`, `deleteTask()`, `toggleComplete()`, and `updateStats()`.

## Project Structure
```
/smart-todo-app/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Purpose of the App
Help users manage daily goals quickly with clear filters and real‑time insights.

## JavaScript Concepts Applied
- Arrays & methods: `.push()`, `.filter()`, `.findIndex()`, `.splice()`
- DOM manipulation: `innerHTML`, template functions, event delegation
- Events: submit, click, change, dblclick, keydown, blur
- State & persistence: in‑memory array + **localStorage**
- Functions & modular design

## Filters & Analytics — How They Work
- **Filters**: In `renderTasks(filter)`, tasks are filtered by `completed` state and only the subset is rendered. Active filter button gets an `.active` style.
- **Analytics**: `updateStats()` computes `total`, `completed`, and `pending` from the same source of truth (the `tasks` array) and updates the sidebar live whenever tasks change.

## Optional Enhancements (Included)
- **Inline Edit**: Double‑click a task title to edit. `Enter` saves, `Escape` cancels, `blur` commits with validation.
- **LocalStorage**: Tasks, the last‑used filter, and theme preference are persisted.
- **Theme Toggle**: Click the moon/sun button to switch themes (CSS custom properties).

## Accessibility & UX
- Keyboard friendly (focus states; Enter/Escape in editor)
- `aria-live` regions for status updates
- Empty state messaging

## How to Run
1. Open `index.html` in any modern browser (no build step needed).
2. Add tasks, try filters, double‑click to edit, and toggle theme.

## Screenshots (Optional)
_Add your screenshots here (e.g., `/screenshots/`)_
