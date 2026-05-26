# AGENTS.md

## Project Overview

`create-mantastack` is a CLI scaffolding tool that generates a production-ready React project with an opinionated stack: **Mantine + Tailwind CSS + TanStack (Router, Query, Form) + Vite + TypeScript**.

It is a **Rust binary** distributed via npm, with a thin Node.js shim as the entry point. The Rust CLI handles interactive prompts, template copying, and dependency installation.

## Commands

```bash
cargo build                # Build the Rust binary
cargo build --release      # Release build → target/release/create-mantastack
cargo run                  # Run the CLI locally (scaffold into CWD)
bun install                # Install JS dev dependencies
```

No tests, lint, or CI config currently exist.

## Architecture

### Control Flow

```
bin/index.ts              # Node.js shim — spawns native/mantastack binary
  ↓
src/main.rs               # Entry point — orchestrates prompts → scaffold
  ↓
src/prompts.rs            # Interactive CLI via cliclack: project name, package manager, install deps
  ↓
src/scaffold.rs           # Copies template/ → <project>/, replaces project name in package.json
  ↓
src/installer.rs          # Runs <pkg-manager> install (Windows-aware via cmd /C)
```

### Module Breakdown

| Module    | File               | Purpose                                                                                                        |
|-----------|--------------------|----------------------------------------------------------------------------------------------------------------|
| Entry     | `src/main.rs`      | Calls `run_prompts()` → `scaffold()`, prints final outro with `cd` + `run dev` instructions                    |
| Config    | `src/config.rs`    | `Config { name: String, package_manager: String, install: bool }` — serde-serializable struct                  |
| Prompts   | `src/prompts.rs`   | Interactive prompts via `cliclack`: project name (validated), package manager (select), install (confirm)      |
| Scaffold  | `src/scaffold.rs`  | Ensures target dir is fresh, copies `template/` contents, string-replaces `"name": "template"` in package.json |
| Installer | `src/installer.rs` | Runs `<pkg-manager> install` with inherited stdio; wraps in a cliclack spinner                                 |
| Bin shim  | `bin/index.ts`     | `#!/usr/bin/env node` script that spawns `../native/mantastack` with forwarded args and stdio                  |

### Package Distribution

The npm package (`create-mantastack`) includes three directories (via `package.json` `files` field):
- `bin/` — Node.js CLI entry (`bin/index.ts`)
- `native/` — Platform-specific compiled Rust binary (`native/mantastack`)
- `template/` — Complete project template

### Key Dependencies (Rust)

| Crate      | Purpose                                                    |
|------------|------------------------------------------------------------|
| `anyhow`   | Error handling with context                                |
| `cliclack` | Interactive CLI prompts (input, select, confirm, spinners) |
| `console`  | Terminal styling (`style()`)                               |
| `fs_extra` | Recursive directory copying                                |
| `serde`    | Config struct serialization                                |

## Template

Single `template/` directory containing the full stack. No overlays, addons, or patching.

### Stack

| Layer         | Library                            | Version |
|---------------|------------------------------------|---------|
| UI Framework  | React                              | ^19     |
| Component Lib | Mantine Core + Hooks               | ^8.3    |
| Icons         | Tabler Icons                       | ^3.44   |
| CSS           | Tailwind CSS v4                    | ^4.3    |
| Routing       | TanStack Router                    | ^1.170  |
| Data Fetching | TanStack React Query               | ^5.100  |
| Forms         | TanStack React Form                | ^1.32   |
| DevTools      | TanStack DevTools (Router + React) | latest  |
| Build         | Vite 8                             | ^8.0    |
| Language      | TypeScript (strict)                | ^6.0    |
| Linting       | ESLint + @tanstack/eslint-config   | ^0.4    |

### Template File Map

```
template/
├── .gitignore                  # node_modules, dist, .tanstack
├── bun.lock                    # Lockfile for Bun
├── eslint.config.ts            # TanStack ESLint preset
├── index.html                  # HTML shell with <div id="app">
├── package.json                # "name": "template" (replaced at scaffold time)
├── tsconfig.json               # Strict TS, path alias @/* → ./src/*
├── vite.config.ts              # Tailwind, TanStack Router, React, devtools plugins
├── public/
└── src/
    ├── main.tsx                # App entry — creates router, renders RouterProvider
    ├── routeTree.gen.ts        # Auto-generated route tree (TanStack Router)
    ├── styles.css              # Tailwind imports + Inter/JetBrains Mono fonts + custom utilities
    ├── components/
    │   ├── Header.tsx          # Sticky header with logo, theme toggle (Mantine ActionIcon)
    │   └── Footer.tsx          # Branded footer with MIT license link
    ├── lib/
    │   └── query-client.ts     # SSR-safe QueryClient singleton (makeQueryClient + getQueryClient)
    └── routes/
        ├── __root.tsx          # Root layout: MantineProvider + QueryClientProvider + AppShell + devtools
        └── index.tsx           # Home page with feature cards and terminal-style install command
```

### Template Configuration Details

- **Path alias**: `#/*` → `./src/*` (via `package.json` imports) and `@/*` → `./src/*` (via `tsconfig.json` paths)
- **Vite plugins**: `devtools()` → `tailwindcss()` → `tanstackRouter({ autoCodeSplitting: true })` → `react()`
- **PostCSS**: Uses `postcss-preset-mantine` and `postcss-simple-vars` for Mantine theming
- **Router config**: `defaultPreload: 'intent'`, `scrollRestoration: true`, `defaultPreloadStaleTime: 0`
- **QueryClient defaults**: `staleTime: 60 * 1000` (1 minute)
- **Dev server port**: 3000 (via `vite dev --port 3000`)

## Conventions & Gotchas

- **Rust edition 2024** — requires a recent Rust toolchain
- **`bin/` is gitignored** — `bin/index.ts` is source; `bin/index.js` is the compiled version. Both must exist for npm distribution
- **`native/` directory** — the compiled Rust binary must be placed at `native/mantastack` for npm distribution. This path is gitignored
- **Project name replacement** — done via string replacement of `"name": "template"` in `scaffold.rs`. If the template package.json changes that literal, the replacement will break
- **Destination must not exist** — `scaffold.rs` bails if the target directory already exists (no overwrite/merge)
- **Package manager validation** — `prompts.rs` validates project name (non-empty, no spaces) but does not check if the selected package manager is actually installed; `installer.rs` will error at runtime if not found
- **No `--yes` / non-interactive mode** — all prompts are interactive, no CLI flags for headless usage
- **Single template** — no template selection, overlays, or addons. The entire stack is baked into one `template/` directory
