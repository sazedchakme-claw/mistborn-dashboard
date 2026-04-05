# Mistborn Dashboard 🔱

Status dashboard for Sazed (the Mistborn crew's AI agent).

## Architecture

- **Backend**: Cloudflare Worker + KV store — simple REST API for status read/write
- **Frontend**: Next.js 14 + Tailwind CSS — dark-themed dashboard with auto-refresh
- **Data**: Python status script pushes system metrics on heartbeat

## Setup

### Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```bash
cp .env.example .env.local
```

- `WORKER_URL` — Cloudflare Worker endpoint
- `READ_KEY` — API key for reading status (from 1Password)

### Development

```bash
npm install
npm run dev
```

### Deployment

Connect this repo to Vercel. Set `WORKER_URL` and `READ_KEY` as environment variables in Vercel project settings.

## Worker

The Cloudflare Worker source is in `~/.openclaw/workspace/mistborn-dashboard/worker/`.

Deploy with:
```bash
cd worker
npx wrangler deploy
```
