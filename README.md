# Gattarot

Web app in Spanish to read a cat tarot: choose a spread and a topic, search for the cards and see their meanings.

## Run locally

    npm install
    npm run dev

Open the address Vite prints.

## Card meanings

Edit `content/tarot.md`, keeping each text on one line. The app reads it directly.
`npm run build` stops if a text is missing or a line is not in the expected format.

## Spreads

Spreads are defined in `src/spreads.ts`.

## Publish

1. Create a GitHub repo named `gattarot` (the name must match `base` in `vite.config.ts`).
2. In Settings → Pages, set the source to **GitHub Actions**.
3. Push to `main`.
