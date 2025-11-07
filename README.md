# Mustafizur Chat

WhatsApp-inspired messaging experience tailored for the web. Built with Next.js, React, and modern UI details to showcase a premium chat surface branded as **Mustafizur Chat**.

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000` to explore the interface.

## Available Scripts

- `npm run dev` – Start the development server.
- `npm run build` – Create an optimized production build.
- `npm run start` – Serve the production build locally.
- `npm run lint` – Run ESLint with Next.js defaults.

## Features

- Elegant, responsive clone of the WhatsApp desktop layout.
- Searchable conversation list with unread badges.
- Real-time style composer with typing indicator feedback.
- Local message state with instant sends and auto-replies for demo flow.
- Rich iconography via Tabler Icons.

## Tech Stack

- Next.js 14 (App Router)
- React 18 with client components
- TypeScript with strict mode
- CSS modules via global stylesheet

## Deploy

The project is ready for Vercel deployment:

```bash
npm run build
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-725dc94b
```

Once deployed, verify with:

```bash
curl https://agentic-725dc94b.vercel.app
```
