# Employee Skill Tracker Dashboard

A lightweight HR dashboard to add, view, filter, edit, and export employee skills — built using **vanilla HTML, CSS, and JavaScript**.

## Overview
- Add employees via a validated form
- Render a dynamic, filterable table
- View live stats (totals, certification counts, most common skill)
- Persist data with **Local Storage**
- **Edit inline** via form repopulation; **Delete** entries
- Skill input uses **tag-based UI** (type and press Enter)
- Export filtered results to **CSV**

## Key JavaScript Concepts Applied
- DOM selection & manipulation (`querySelector`, `createElement`, `innerHTML`)
- Events: `submit`, `click`, `blur`, `input`
- Form handling & validation (regex for email)
- Arrays: `map`, `filter`, `reduce`, `forEach`
- State & persistence with `localStorage.setItem/getItem`

## Features
### Core
- Registration form with validation (name, email, department, skills, certified)
- Dynamic table render and deletion
- Department & Certified filters + text search
- Live stats panel

### Bonus (Implemented)
- Local Storage persistence
- Edit functionality (click **Edit** to load into the form and save)
- Skill Tag UI (chips + backspace/remove, paste to add multiple)
- CSV export (respects active filters & search)

## How to Run
1. Download the repository/folder.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).
3. Add employees and play with filters/search. Data persists automatically.

> Tip: Use **Clear Saved Data** to reset Local Storage.

## How to Test
- Try invalid inputs (short name, bad email) and verify inline errors.
- Add multiple employees, toggle filters, and observe live stats.
- Edit an employee, change skills, and confirm update.
- Download CSV and open it in Excel/Sheets.

## Screenshots (Optional)
_Add screenshots of the form, table, and CSV file as needed._

## Project Structure
```
/employee-skill-tracker/
├── index.html
├── style.css
├── script.js
└── README.md
```
