# Nail Muse AI

A nail art inspiration app: describe a look and get AI-generated design ideas with difficulty, trend scores, and pro tips, alongside a community feed.

Built with React, Vite, Framer Motion, and the Claude API.

## Run locally

```bash
npm install
cp .env.example .env.local   # add your Anthropic API key
npx vercel dev               # runs the app and the /api/search function
```

`npm run dev` alone starts the frontend, but AI search needs the `/api/search` function, so use `vercel dev`.

## Deploy

Import the repo on Vercel and add `ANTHROPIC_API_KEY` under Environment Variables. The key stays server-side in `api/search.js` and is never sent to the browser.
