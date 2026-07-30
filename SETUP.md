# Initial Setup Reference

This project uses the following tools and libraries. Refer to their official docs for current setup instructions.

## Toolchain

- **Vite+** — unified entry point for Vite, Oxlint, Oxfmt, Rolldown, Vitest
  - https://viteplus.dev/guide
  - Oxlint: https://oxc.rs/docs/guide/usage/linter.html
  - Oxfmt config: https://oxc.rs/docs/guide/usage/formatter/config-file-reference.html
  - Config: `semi` = false, `singleQuote` = true
- **pnpm** — https://pnpm.io/installation

## Framework

- **TanStack Start** — full-stack React (TanStack Router + Vite)
  - https://tanstack.com/start/latest/docs/framework/react/overview
  - Routing: https://tanstack.com/router/latest

## UI

- **React Aria Components** — headless, accessible
  - https://react-aria.adobe.com/getting-started
- **shadcn/ui** — CLI to scaffold React Aria components
  - CLI: https://ui.shadcn.com/docs/cli
  - Use `--base aria` flag for React Aria base
  - Components: https://ui.shadcn.com/docs/components/base

## State Management

- **Zustand** — https://github.com/pmndrs/zustand

## Maps

- **@react-google-maps/api** — https://react-google-maps-api-docs.netlify.app
