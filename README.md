# create-mantastack <a href="https://npmjs.com/package/create-mantastack"><img src="https://img.shields.io/npm/v/create-mantastack" alt="npm package"></a>

Scaffold a React project with Mantine, Tailwind CSS, TanStack Router, TanStack Query, TanStack Form, Vite, and TypeScript — all wired up and ready to go.

## Scaffolding Your First Mantastack Project

With NPM:

```bash
npm create mantastack@latest
```

With Yarn:

```bash
yarn create mantastack
```

With PNPM:

```bash
pnpm create mantastack
```

With Bun:

```bash
bun create mantastack
```

Then follow the prompts!

You will be asked for:

1. **Project name** — the directory to create (must be non-empty, no spaces)
2. **Package manager** — choose between `bun`, `pnpm`, or `npm`
3. **Install dependencies** — optionally run install right away

Once done:

```bash
cd my-app
<package-manager> run dev
```

## CLI Arguments (Non-Interactive)

You can skip prompts by passing positional arguments:

```bash
create-mantastack <project-name> [package-manager] [--no-install]
```

Examples:

```bash
create-mantastack my-app pnpm --no-install
create-mantastack my-app bun
```

## What's Included

The generated project comes with a fully configured stack:

| Tool                | Purpose                       |
|---------------------|-------------------------------|
| React 19            | UI framework                  |
| TypeScript (strict) | Type safety                   |
| Mantine v8          | Component library & theming   |
| Tailwind CSS v4     | Utility-first CSS             |
| TanStack Router     | File-based, type-safe routing |
| TanStack Query      | Async state management        |
| TanStack Form       | Type-safe forms               |
| Vite 8              | Build tool with fast HMR      |

All providers, devtools, path aliases, and ESLint config are pre-wired.

## Generated Project Structure

```
my-app/
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── eslint.config.ts
├── public/
└── src/
    ├── main.tsx
    ├── styles.css
    ├── routeTree.gen.ts
    ├── components/
    │   ├── Header.tsx
    │   └── Footer.tsx
    ├── lib/
    │   └── query-client.ts
    └── routes/
        ├── __root.tsx
        └── index.tsx
```

## Features

- **Dark mode** — toggle built into the header, powered by Mantine's color scheme
- **File-based routing** — add a file to `src/routes/` and TanStack Router generates the route tree
- **SSR-ready QueryClient** — singleton pattern easy to use in client contexts
- **Path aliases** — `@/` and `#/` both resolve to `./src/`
- **DevTools included** — TanStack Router and React DevTools in development

## License

- **`create-mantastack` CLI tool** — [zlib](./LICENSE)
- **Generated project template** — [MIT](./template/LICENSE)

## Shipping / Release

We do not commit `bin/index.js`. The Node shim is built in CI using Bun right before publishing.

Release flow (CI):

1. Update `package.json` version.
2. Push a tag like `vX.Y.Z`.
3. GitHub Actions builds native binaries for linux/macos/windows.
4. CI builds `bin/index.js` via `bun run build:bin` and publishes to npm.

Required secrets:
- `NPM_TOKEN` (npm publish token)

