# AA Coffee Machine Solution

A React website for AA Coffee Machine Solution, showcasing espresso machines, grinders, coffee equipment services, wholesale solutions, and company information.

## Requirements

- Node.js 22
- pnpm 10

The project pins these tool versions in `.mise.toml`.

## Getting started

Install dependencies and start the development server:

```sh
pnpm install
pnpm dev
```

Vite prints the local URL when the server starts.

## Available commands

| Command | Description |
| --- | --- |
| `pnpm dev` | Start the development server |
| `pnpm build` | Create a production build in `dist/` |
| `pnpm preview` | Preview the production build locally |
| `pnpm format` | Format project files with Oxfmt |

## Project structure

- `src/app/` - Router and top-level app component
- `src/components.tsx` - Shared layout and UI components
- `src/pages.tsx` - Website pages
- `src/data.ts` - Product and site content
- `src/index.css` - Global styles and Tailwind CSS
- `public/images/` - Site, client, and product images
