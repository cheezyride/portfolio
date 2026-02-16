# Portfolio — Multidisciplinary Music Creative

A premium, minimal single-page portfolio for an artist / producer / mixing & mastering engineer / songwriter.

## Quick start

1. Open `index.html` in a browser, or serve the `portfolio` folder locally (e.g. `http://localhost/main/portfolio/`).
2. Add your own audio files in the `audio` folder — see `audio/README.txt`.
3. Edit `index.html` to replace placeholder copy, links, and image placeholders with your content.

## Customization

- **Colors & type** — Edit CSS variables in `css/main.css` (`:root`).
- **Sections** — All content is in `index.html`; duplicate or remove section blocks as needed.
- **Audio** — Point each `<audio src="...">` to your tracks; the player and waveform work with any source.
- **Images** — Replace the `.about__image-placeholder` and `.gallery__placeholder` divs with `<img src="..." alt="...">` and adjust the CSS if needed.

## Structure

- `index.html` — Single page, all sections.
- `css/main.css` — Layout, typography, animations, responsive.
- `js/main.js` — Nav, smooth scroll, scroll animations, parallax.
- `js/audio-player.js` — Play/pause, time display, waveform bars (Web Audio API when playing).
- `audio/` — Place your MP3 (or WAV/OGG) files here.

No build step required. Works in modern browsers.
