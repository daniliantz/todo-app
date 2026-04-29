# AGENTS.md

Guidance for agents working in this repository.

## Project Overview

- This is a small Vite + React + TypeScript todo app.
- Source code lives in `src/`; reusable UI pieces live in `src/components/`.
- The app uses TodoMVC markup and classes from `todomvc-app-css`.
- UI copy is currently Spanish; keep new user-facing todo app text consistent with that unless the task asks otherwise.

## Commands

- Install dependencies with `npm install` if needed.
- Run the app with `npm run dev`.
- Check production build and TypeScript with `npm run build`.
- Run linting with `npm run lint`.

## Code Style

- Use TypeScript and React function components.
- Keep component props typed with local `interface Props` declarations, matching the existing components.
- Prefer existing shared types from `src/types.d.ts` for todo data and filter values.
- Keep todo filter constants in `src/consts.ts`; derive filter types from those constants.
- Follow the existing lint style: single quotes, no semicolons, strict TypeScript, and no unused values.
- Avoid unrelated formatting churn. Several existing JSX attributes are split according to the current style; preserve nearby style when editing.

## App Patterns

- `src/App.tsx` owns the todo list state and selected filter state.
- Child components receive callbacks for mutations such as add, remove, toggle, clear completed, and filter changes.
- Todo IDs are strings; new todos currently use `crypto.randomUUID()`.
- Filtering is controlled by `TODO_FILTERS` and `FILTER_BUTTONS`.
- Keep TodoMVC class names such as `todoapp`, `new-todo`, `todo-list`, `completed`, `toggle`, `destroy`, `footer`, and `filters` so the imported CSS continues to apply.

## Build And Deployment Notes

- Vite is configured with `base: '/todo-app/'` in `vite.config.ts`; do not change it unless the deployment target changes.
- `dist/` contains generated build output. Do not edit generated files directly unless the task explicitly asks for build artifacts.

## Scope Discipline

- Keep changes tightly scoped to the requested issue.
- Do not refactor unrelated code, rename components, change dependencies, or rewrite styling unless required.
- Before finishing, run `npm run lint` and `npm run build` when feasible.
