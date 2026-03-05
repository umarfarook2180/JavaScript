# Interactive Onboarding Quiz App (TechNova)

A lightweight, accessible, and responsive **JavaScript quiz app** to help new hires review company values, benefits, and security best practices. It shows feedback after each answer, tracks score, and displays a custom message on completion. Includes a progress bar, keyboard accessibility, and optional sound effects.

## ✨ Features
- Welcome, Quiz, and Result screens
- One question at a time with multiple choices
- Immediate feedback + brief explanation after each selection
- **2-second** auto-advance to next question
- Score tracking and final performance message
- Progress bar and timer (elapsed time)
- Keyboard accessible (Tab/Enter/Space); buttons are disabled after selection
- Responsive design (320px – 1024px+)
- Optional sound feedback (correct/wrong)

## 🧠 JavaScript Concepts Used
- Variables with `let`/`const`; primitive types (`string`, `number`, `boolean`)
- Comparison/logical operators (`===`, `!==`, `&&`, `||`, ternary-like branching via `if/else`)
- Functions for core flow: `startQuiz`, `renderQuestion`, `selectAnswer`, `nextQuestion`, `endQuiz`
- Control flow with `if/else`, loops (`forEach`), array indexing
- DOM APIs: `getElementById`, `querySelectorAll`, `textContent`, `innerHTML`, `classList`, attributes
- Timers: `setTimeout` for 2s transitions; `setInterval` for the timer

## 📁 Project Structure
```
/onboarding-quiz/
├── index.html
├── styles.css
├── script.js
├── /assets/
│   └── /sounds/
│       ├── correct.wav
│       └── wrong.wav
└── README.md
```

## 🚀 How to Run
1. Download and unzip the project.
2. Open `index.html` in any modern browser (Chrome, Edge, Firefox, Safari).
3. Click **Start Quiz** and follow on-screen instructions.

> No build tools or servers required.

## 🔊 Sound Settings
- Sounds play when an answer is marked correct/incorrect.
- If you prefer silent mode, simply mute the tab or delete the files under `/assets/sounds/`.

## 🖼️ Screenshots (Optional)
You can add screenshots of the Welcome, Question, and Result screens here.

## ✅ Requirements Coverage
This app implements behavior, data structure, JavaScript functionality, DOM interaction, and UX requirements described in the assignment brief, including optional UX enhancements like a progress bar and timer.
