# P101 — Python Mastery Portal

> Built for Prof. Jade Cao's Python course at Central Carolina Community College (CCCC).  
> Bridges her full lecture series (Modules 1.0–14.1) with Tony Gaddis's *Starting Out with Python* (6th Ed.) & *Python Crash Course*.

**Live site → https://reign3418.github.io/P101/**

---

## What This Is

P101 is a bilingual (English / Spanish) Python learning portal that runs 100% in the browser with zero telemetry and zero server-side data storage. All Python code executes via **Pyodide WebAssembly** — no backend required. It is fully FERPA-compliant.

---

## Features

### 📚 Full Curriculum Modules 1–14 & Capstone (18 Chapters, 37 Sections)
Structured learning modules aligned to Prof. Cao's entire semester sequence, the Gaddis textbook, and modern engineering tracks:

| Module Code | Portal Ch | Topic |
|-------------|-----------|-------|
| Module 1 | 1 | Variables, Data Types & F-Strings |
| Module 2.1 | 2 | Intro to Lists |
| Module 2.2 | 3 | For Loops & Tuples |
| Module 3.1 | 4 | If / Elif / Else Decision Structures |
| Module 3.2 | 5 | Dictionaries |
| Module 4.1/4.2 | 6 | While Loops & Workshops |
| Module 5.1/5.2 | 7 | Functions & Scope |
| Module 6.1 | 8 | Classes & Object-Oriented Design (Part 1: Building Objects) |
| Module 6.2 | 9 | Classes, Part 2: Connecting Classes (Inheritance & Composition) |
| Module 7.1 & 7.2 | 10 | Files, Robust Programs & JSON Persistence (Gaddis Ch 6) |
| Module 8.1 | 11 | Testing Your Code (assert, pytest, & Behavior) |
| Module 9.1 & 9.2 | 12 | How Python Really Works & Program Design (References, Mutability, Decomposition) |
| Module 10.1 & 10.2 | 13 | Automotive Test Automation & CAN Validation (pytest, DBC, Plausibility, HIL) |
| Module 11.1 & 11.2 | 14 | Data Analytics, Visualization & NC Population Lab (Seven Lenses, Regression) |
| Module 12.1 & 12.2 | 15 | Game Development: Game Loops, Physics & Mechanics (Pygame, AABB, Gravity) |
| Module 13.1 & 13.2 | 16 | Software Development: Event-Driven GUIs & Full CRUD (Tkinter, Non-Destructive Filter) |
| Module 14.1 | 17 | Introduction to Algorithms: Search, Sort, Big-O & Recursion |
| Extended Ch 14 | 18 | Database Programming with SQLite & Parameterized Queries |

Each section includes:
- **💡 The Why** — pedagogical explanation with real-world analogies, RAM trace, and CPython internals
- **Key Mechanics** — live runnable code example via Pyodide
- **🏋️ Muscle Memory Rep Lab** — randomized interactive coding exercises with instant grading
- **⚠️ Common Trap** — pitfall warnings
- **❓ Checkpoint Quiz** — multi-choice quiz with automatic review flagging

### 📓 Notebook Lab (BYOD)
- **💡 "The Why" & Gaddis Textbook Companion Bridge** — automatically connects notebook lecture questions (e.g. *"What Happens When We Create an Object?"*) directly to Tony Gaddis's *Starting Out with Python* (6th Ed.) textbook chapters, pedagogical rationales, step-by-step RAM execution traces, and 1-click curriculum navigation
- Import any `.ipynb` Jupyter notebook (drag & drop or file browser)
- Code cells are fully interactive textareas — edit, run with **Shift+Enter**, reset, or copy
- **🎯 Scaffolded Learning Detection** — automatically identifies `# TODO`, `raise NotImplementedError`, empty string/zero placeholders and badges each cell as:
  - 🟣 `Starter Template` — not yet started
  - 🟡 `In Progress` (pulsing) — user has started editing
  - 🟢 `Completed ✓` — exercise satisfied
- Collapsible **Learning Goals** accordion extracts TODO items into a numbered checklist
- Run All Cells button + Add Scratchpad Cell button
- Filename truncation with tooltip for long filenames

### 📊 Stats & Analytics Dashboard
- Live session timer with idle protection (pauses after 2 min inactivity)
- Per-module engagement: visits, time spent, reps done, quiz passes
- **Curriculum Balance Matrix** — flags never-touched and barely-touched modules
- **Muscle Memory Rep Log** — every successful Pyodide execution logged with timestamp and elapsed time
- Jump to Notebook Lab directly from the stats page

### 🏛️ Academic White Paper
- Full bilingual (EN/ES) academic white paper on the pedagogical theory behind P101
- Covers: Cognitive Load Theory (Sweller), CRA scaffolding, zero-telemetry architecture, multilingual equity (UDL)
- In-modal language switch independent of the app language
- Direct link button to the canonical [WHITE_PAPER.md](https://github.com/Reign3418/P101/blob/main/WHITE_PAPER.md)

### 📑 Data Science Reference Toolkit (Cheat Sheets)
- **Interactive, Searchable Quick-Reference** — comprehensive syntax and pedagogical guide for scientific Python computing:
  - **NumPy Basics**: 1D/2D array creation, shape inspection, vectorized arithmetic, dot products (`@`), slices, boolean masks, and summary statistics (`axis=0/1`).
  - **Matplotlib 3.10**: Figure anatomy, object-oriented `fig, ax = plt.subplots()`, scatter, bar, histograms, subplots, layout adjustments, and high-res figure exports.
  - **SciPy Linear Algebra**: Matrix inverse (`linalg.inv`), determinant (`linalg.det`), norms, system solvers for $Ax = b$ (`linalg.solve`), least squares (`linalg.lstsq`), eigenvalues (`linalg.eig`), and SVD (`linalg.svd`).
- **Live Pyodide WebAssembly Execution** — run any cheat sheet drill directly inside the modal with real-time stdout output.
- **1-Click Snippet Copying** with instant clipboard feedback.
- **Peer Contributor Recognition** — honors peer contributor **Sarah Cox** for sharing reference sheets distributed by Prof. Jade Cao.

### 🌐 Bilingual Support (EN / ES)
- Full English ↔ Spanish language parity for all UI strings
- Voice narration via Web Speech API in both languages
- Language switch in global header — always accessible regardless of active view

### 🔒 Zero Telemetry
- No analytics, no cookies, no remote data storage
- All session stats stored in `localStorage` on the user's device only
- `localStorage` keys: `p101_learning_stats`, `p101_rep_log`, `p101_lang`, `p101_user_notebooks`, `py_completed_sections`, `py_review_queue`

---

## Citations

**Cao, Jade.** Python Programming Lecture Modules & Lab Guides (Modules 1.0–14.1). Central Carolina Community College (CCCC).

**Gaddis, Tony.** *Starting Out with Python.* 6th ed., Pearson, 2024.

**Cox, Sarah.** *Data Science Reference Sheets (NumPy, Matplotlib, SciPy Linear Algebra).* Shared in CCCC Python class, distributed by Prof. Jade Cao.

---

## Architecture

| Layer | Technology |
|-------|------------|
| Framework | React 18 + Vite |
| Styling | Tailwind CSS |
| Python Runtime | Pyodide v0.26.2 (WebAssembly) |
| Voice | Web Speech API |
| Persistence | localStorage |
| Deployment | GitHub Pages (`gh-pages` branch) |

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the full technical design.

---

## Local Development

```powershell
npm install
npm run dev
```

## Deploy to GitHub Pages

```powershell
npm run build
cd dist
git init -b gh-pages
git config user.name "Reign3418"
git remote add origin https://github.com/Reign3418/P101.git
git add .
git commit -m "deploy: ..."
git push -f origin gh-pages
cd ..
Remove-Item -Recurse -Force dist\.git
```
