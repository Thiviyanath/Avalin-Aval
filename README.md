# Avalin Avan - P&Y Digital Wedding Invitation

A premium digital wedding invitation web app that opens like a card/book.

## Quick Start

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal.

## Build

```bash
npm run build
```

## Deploy on Vercel

1. Upload this folder to GitHub.
2. Go to Vercel and import the GitHub repository.
3. Framework: Vite.
4. Build Command: `npm run build`.
5. Output Directory: `dist`.
6. Deploy and share the link on WhatsApp.

## Replace Images

Keep your files inside `public/invitation/` with these names:

- `P&Y Front.png`
- `P&Y Inside Left.png`
- `P&Y Inside Right.png`
- `P&Y Back.png`

## Optional Music

Add a file named `music.mp3` inside the `public` folder. The Music button will work automatically.

## Edit RSVP / Location

Open `src/main.jsx` and change:

```js
const MAP_LINK = '...';
const WHATSAPP_LINK = '...';
```
