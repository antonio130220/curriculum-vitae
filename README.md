# António Gonga — Curriculum Vitae

Bilingual personal CV site (Portuguese and English) for António Gonga. The screen experience is an interactive tile grid; printing uses a one-page Harvard A4 layout.

## Run locally

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:4173`.

## Build

```bash
npm run build
npm run preview
```

`npm run build` writes the production site to `dist/`.

## Deploy

This is a static Vite site. After `npm install` and `npm run build`, publish the contents of `dist/` to any static host. No environment variables or secrets are required.

For a local production check:

```bash
npm run build
npm run preview
```

Then open `http://127.0.0.1:4173`.
