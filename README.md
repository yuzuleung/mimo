# Mimo

Mimo is a low-burden emotion journal with lightweight AI-style long-term
insights. This repository is organized as a small monorepo for Web, iOS, and a
shared backend surface.

## Structure

```text
Mimo/
├── web/       # Vinext / React / TypeScript web prototype and PRD page
├── ios/       # Native SwiftUI iOS prototype
├── backend/   # Shared DB, Worker, API, and AI service surfaces
└── README.md
```

## Web

```bash
cd web
npm install
npm run dev
```

The Web app contains the current Mimo prototype at `/` and the PRD / product
case page at `/prd`.

## Backend

```bash
cd backend
npm install
npm run dev
```

For now, `backend dev` starts the shared Vinext / Cloudflare Worker local
runtime through the Web project. Database migrations can be generated with:

```bash
cd backend
npm run db:generate
```

## iOS

Open this project in Xcode:

```text
ios/Mimo/Mimo.xcodeproj
```

Choose the `Mimo` scheme, select an iPhone Simulator, then press Run.
