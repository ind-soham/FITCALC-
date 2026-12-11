# FITCALC — BMI & Daily Calorie Estimator (Case Study No. 65)

A responsive Apple-styled web application for **Case Study No. 65 (B.Tech CSE 2026–30 — Programming Fundamentals with Python)** with a clean separation of concerns:

- `fitness_app.py` — Pure, basic first-year Python script (`check_inputs`, `calculate_fitness`, `run_fitness_check`, `input()`, and `print()`). Zero web or DOM code inside.
- `index.html` — Clean semantic HTML layout.
- `style.css` — Apple-inspired minimalist stylesheet (`#F5F5F7` canvas, elevated cards, translucent navigation bar, responsive grid).
- `script.js` — Handles all UI button events, presets, DOM updates, and runs `fitness_app.py` in the browser via Pyodide.

## How to Run & Deploy

1. **Locally:** Open the folder in VS Code and click **Go Live** (Live Server), or run `python -m http.server 8000` in your terminal and open `http://localhost:8000`.
2. **GitHub Pages:** Upload `index.html`, `style.css`, `script.js`, `fitness_app.py`, and `README.md` to the root of your GitHub repository, then enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.
