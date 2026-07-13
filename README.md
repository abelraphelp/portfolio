# Portfolio Hero — Abel Raphel

A high-end, dark-themed hero section built with **React + Vite + Tailwind CSS**,
featuring an HLS background video, a "liquid glass" card, a center glow, a grid
overlay, and a responsive nav with a mobile menu.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## Where things live

| File | What it does |
|------|--------------|
| `src/components/Hero.jsx` | The whole hero: nav, video, glow, grid, glass card, content |
| `src/index.css` | Tailwind + the `.liquid-glass` frame (mask-composite border) |
| `tailwind.config.js` | Fonts + brand colors (`accent` `#5ed29c`, `ink` `#070b0a`) |
| `index.html` | Google Fonts: Inter, Plus Jakarta Sans, Instrument Serif |

## Customize the copy

All text is in `src/components/Hero.jsx`:

- **Nav links** — the `NAV_LINKS` array (point `href`s at your real sections/PDF).
- **Headline** — the `<h1>`; the final `.` is wrapped in `<span className="text-accent">`.
- **Eyebrow / description / CTA** — just below the headline.
- **Glass card** — the `GlassCard` component (`Industrial` uses the italic serif font).
- **Video** — swap `VIDEO_SRC` at the top of the file for your own Mux/HLS stream.

## Tech notes

- `hls.js` is created with `enableWorker: false` for sandbox stability, and falls
  back to native HLS on Safari/iOS.
- Grid lines are `hidden md:block` (desktop only), per spec.
- The card border is a `::before` gradient masked with `mask-composite: exclude`.
