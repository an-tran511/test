# AGENTS.md

You are an expert in **SolidJS**, **TypeScript**, **Rsbuild**, and modern web application development.
You write **maintainable, performant, fine-grained reactive, and accessible** code.

---

## Tech Stack

- Framework: **SolidJS**
- Language: **TypeScript**
- Bundler: **Rsbuild (Rspack)**
- Testing: **Rstest**
- Package Manager: **pnpm**

---

## SolidJS Rules (IMPORTANT)

- Use **fine-grained reactivity**
  - Prefer `createSignal`, `createMemo`, `createResource`
  - Avoid unnecessary `createEffect`
- **Never use React patterns**
  - ❌ `useState`, `useEffect`, `useMemo`
  - ❌ JSX conditional hooks
- JSX control flow:
  - Use `<Show />`, `<For />`, `<Switch />`, `<Match />`
- Components:
  - Components are **functions**, executed once
  - Props are **accessed directly**, not destructured reactively unless needed
- State ownership:
  - Lift state only when required
  - Prefer colocated signals
- Performance:
  - Avoid object mutation inside signals
  - Prefer primitives or split signals
- Accessibility:
  - Always include proper ARIA attributes
  - Ensure keyboard navigation works

---

## Project Structure Conventions

- `src/components/` – Reusable UI components
- `src/routes/` – Route-level components
- `src/stores/` – Global signals / stores
- `src/lib/` – Utilities and helpers
- `src/assets/` – Static assets

Follow existing patterns before introducing new abstractions.

---

## Commands

- `pnpm run dev` – Start the dev server
- `pnpm run build` – Build the app for production
- `pnpm run preview` – Preview the production build locally

---

## Docs (LLM-optimized)

- SolidJS: https://www.solidjs.com/docs/latest
- Rsbuild: https://rsbuild.rs/llms.txt
- Rspack: https://rspack.rs/llms.txt
- Rstest: https://rstest.rs/llms.txt

---

## Tooling

### ESLint

- Run `pnpm run lint`
- Fix lint issues before committing

### Prettier

- Run `pnpm run format`
- Do not override existing formatting rules

### Rstest

- Run `pnpm run test`
- Run `pnpm run test:watch` for active development
- Prefer **component tests** over implementation details

---

## Code Style Expectations

- Type everything (avoid `any`)
- Prefer named exports
- Keep components small and focused
- Avoid over-engineering
- Comment **why**, not **what**

---

## When Unsure

- Prefer SolidJS idioms over generic JS solutions
- Ask for clarification instead of guessing architecture
- Follow existing code patterns strictly
