# Repository Guidelines

## Project

- Vite + React + TypeScript todo app.
- Source code lives in `src/`; reusable UI is in `src/components/`.
- Shared constants and types live in `src/consts.ts` and `src/types.d.ts`.
- App state and todo behavior should stay outside presentation components when practical.

## Commands

- Install dependencies with `npm install`.
- Run the development server with `npm run dev`.
- Run lint checks with `npm run lint`.
- Run production checks with `npm run build`.

## Style

- Follow the existing TypeScript style: single quotes, no semicolons, explicit prop interfaces, and typed React handlers.
- Keep changes focused on the requested issue.
- Do not commit or push changes from agent work unless explicitly requested.
