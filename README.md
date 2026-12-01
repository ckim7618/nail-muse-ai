# Nail Muse AI

A nail art inspiration app: describe a look and get AI-generated design ideas with difficulty, trend scores, and pro tips, alongside a community feed.

Built with React, Vite, Framer Motion, and the Claude API.

## Run the frontend

```bash
npm install
npm run dev
```

The feed and UI work out of the box.


## AI search

AI search sends requests to `/api/search`, which must be a small backend that holds your Anthropic API key and forwards the request to the Claude API. The key is never placed in the browser, because anything in frontend code is public.

`api/search.js` is a reference implementation of that backend (written as a serverless function). To enable AI search, run it on any platform that supports serverless functions or Node servers, set `ANTHROPIC_API_KEY` as an environment variable (see `.env.example`), and make sure the frontend can reach it at `/api/search`.

Without a backend, the app still loads, but AI search will return an error.
