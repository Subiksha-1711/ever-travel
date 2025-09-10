# quba-proto

Minimal Next.js + Tailwind prototype for QUBA — Smart Travel Companion.

## Quick start

1. Copy `.env.example` to `.env.local` and fill in your Firebase / API keys.
2. `npm install`
3. `npm run dev`
4. Open `http://localhost:3000`

## Notes

- This project uses Firebase Admin in serverless API routes. Provide service account credentials via environment variables.
- The chatbot endpoint falls back to a simple canned response if `OPENAI_API_KEY` is not set.
