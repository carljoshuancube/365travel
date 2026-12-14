# 365travel (Zim365 Travel)

Dark, luxury travel site for Zimbabwe: video splash with Enter button, booking bar, airline logo carousel, destinations, 100 hotels/lodges/Airbnbs (9 per slide, filter by town and type, search, detail popups) and a white car-hire fleet with spec sheet and booking form.

## Test it
Open `index.html` in a browser, or serve the folder (`python3 -m http.server`). It is a prebuilt, self-contained page that loads `media/`.

## Source
- `src/App.jsx`, `src/stays.jsx`, `src/data.js`, `src/listings.json` (100 properties), `input.css` (Tailwind v4), `head.html`
- `build.mjs` compiles Tailwind and bundles React with esbuild into `index.html`. It expects React 19, react-dom, react-icons, esbuild and tailwindcss in `node_modules` (edit `nodePaths` in `build.mjs` to match your setup).
- `tools/` holds the scripts used to turn the Google Sheet export into `src/listings.json`.

## Notes
- Property photos come from the sheet's links. Rows 1-35 have none, and page links show a placeholder with a "View Gallery" link.
- Vehicle photos in `media/car-*.jpg` still carry stock-site watermarks. Replace them with licensed or own photos before launch.
- Specs, prices, vehicle pick-up places and the booking form are sample content (the form sends nothing).
