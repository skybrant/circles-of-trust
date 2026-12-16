# Circles of trust

Look up a Threads account and see the small circles of people who know them, so you can check whether you know anyone there.

This is a clickable prototype. Every account in it is made up, nothing you type is sent or saved, and reloading the page resets it.

## Run it

```sh
npm install
npm run dev
```

## Deploy it

The site is a Cloudflare Worker that serves the files in `public/`.

```sh
npx wrangler login
npm run deploy
```

To deploy on every push instead, connect this repo to the `circles-of-trust` Worker in the Cloudflare dashboard, with `npx wrangler deploy` as the deploy command.

## Files

- `public/app.js`: the rules, the demo data and the drawing
- `public/style.css`: the styles
- `public/_headers`: security headers
- `wrangler.jsonc`: the Worker's settings

The Gabarito font is included under the SIL Open Font License (`public/fonts/LICENSE.txt`).
