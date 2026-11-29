# React Notes App

A notes app built with **React 19 + Vite** — Project #12 in Mirza Zubair's GitHub portfolio.

**Live demo:** https://mz128675-afk.github.io/react-notes-app/

## What it does

- **Create notes** — title + text, with a colour picker (yellow, pink, blue, green, purple, white)
- **Edit notes** — click Edit on any note to change its title, text or colour
- **Delete notes** — with a confirmation, so nothing is lost by accident
- **Pin notes** — pinned notes always stay at the top
- **Live search** — filters notes by title or text as you type
- **Sort** — newest first, oldest first, or title A–Z
- **Saved in localStorage** — notes survive a refresh; 4 sample notes appear on the first run
- **Word count + last-edited date** shown on every note
- Clean, responsive design — works on desktop and mobile

## Tech used

- React 19 (hooks: `useState`, `useEffect`, `useMemo`)
- Vite
- Plain CSS (no framework)
- Browser `localStorage` for saving notes

## How to run

```bash
npm install
npm run dev
```

Then open http://localhost:5173 in your browser.

To build the production version:

```bash
npm run build
npm run preview
```

## Files

- `src/App.jsx` — the whole app (notes list, editor, search, sort, pin, delete)
- `src/sampleNotes.js` — the 4 sample notes shown on first run
- `src/index.css` — all styling
- `src/main.jsx` — React entry point

## Run from source

The live demo above is the built app (files at the repo root). The full Vite source code is in the [`source/`](source/) folder — it contains everything needed to run or rebuild the app yourself:

```bash
cd source
npm install
npm run dev      # open http://localhost:5173
npm run build    # produces the production build in source/dist/
```
