<h1 align="center">Novix UI</h1>

<p align="center">
  React 19 components for TypeScript and Tailwind CSS v4, with light and dark themes.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@novix-ui/react"><img src="https://img.shields.io/npm/v/@novix-ui/react?label=React" alt="Novix UI React package on npm"></a>
  <a href="https://www.npmjs.com/package/@novix-ui/cli"><img src="https://img.shields.io/npm/v/@novix-ui/cli?label=CLI" alt="Novix UI CLI on npm"></a>
  <a href="https://github.com/Pcmhacker-piro/novixui/actions/workflows/ci.yml"><img src="https://github.com/Pcmhacker-piro/novixui/actions/workflows/ci.yml/badge.svg?branch=main" alt="Library checks"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2563eb" alt="MIT license"></a>
</p>

<p align="center">
  <a href="https://www.novixui.com/docs">Documentation</a> ·
  <a href="#use-novix-ui-in-your-app">Quick start</a> ·
  <a href="#novix-ui-cli">CLI</a> ·
  <a href="#contributor-playground">Playground</a> ·
  <a href="#contributing">Contribute</a>
</p>

## Use Novix UI in your app

Install [`@novix-ui/react`](https://www.npmjs.com/package/@novix-ui/react) to use components such as buttons, dialogs and calendars. You can import them directly in your app. The [CLI](#novix-ui-cli) is optional.

This example uses **Node.js 22 or later**, **React 19**, **React DOM 19** and a working **Tailwind CSS v4** setup. The file names follow a Vite app.

### 1. Install the package

Run this in your app folder. The example uses a bookmark icon from `lucide-react`.

```sh
npm i @novix-ui/react@2.0.0 lucide-react
```

<details>
<summary>Using pnpm, Bun or Yarn?</summary>

Run the command for your package manager.

**pnpm**

```sh
pnpm add @novix-ui/react@2.0.0 lucide-react
```

**Bun**

```sh
bun add @novix-ui/react@2.0.0 lucide-react
```

**Yarn**

```sh
yarn add @novix-ui/react@2.0.0 lucide-react
```

</details>

### 2. Add the styles

In `src/index.css`, replace the existing `@import "tailwindcss";` with these two lines.

```css
@import "@novix-ui/react/styles.css";
@source "./";
```

Novix UI includes Tailwind and scans the library’s components. The second line tells Tailwind to scan your `src` folder too. Add another `@source` path for any templates outside that folder.

Import the stylesheet once in `src/main.tsx`.

```tsx
import "./index.css";
```

### 3. Try a bookmark button

Paste this into `src/App.tsx` in a fresh Vite app. Click **Bookmark** to toggle the icon and button style.

```tsx
import { useState } from "react";
import { Button, ThemeProvider } from "@novix-ui/react";
import { Bookmark } from "lucide-react";

export default function App() {
  const [saved, setSaved] = useState(false);

  return (
    <ThemeProvider defaultTheme="system">
      <Button
        type="button"
        aria-pressed={saved}
        variant={saved ? "accent" : "outline"}
        leadingIcon={
          <Bookmark
            aria-hidden="true"
            className="size-4"
            fill={saved ? "currentColor" : "none"}
          />
        }
        onClick={() => setSaved((value) => !value)}
      >
        Bookmark
      </Button>
    </ThemeProvider>
  );
}
```

The button keeps its state until you reload. In an existing app, place `ThemeProvider` once near the root. See the [installation guide](https://www.novixui.com/docs/installation) or explore the [Dialog](playground/demos/Dialog.tsx), [Select](playground/demos/Select.tsx) and [Tabs](playground/demos/Tabs.tsx) demos.

## Novix UI CLI

The [CLI](https://www.npmjs.com/package/@novix-ui/cli) can generate the stylesheet and local component imports. Run it from your app folder after installing the React package.

**For a new setup**, run `init` to create `src/novix.css`. Import `./novix.css` once in `src/main.tsx` and remove any duplicate Tailwind import. If you followed the manual CSS setup above, skip this step.

```sh
npx @novix-ui/cli@2.0.0 init
```

**Find a component** and preview the files before writing them.

```sh
npx @novix-ui/cli@2.0.0 list
npx @novix-ui/cli@2.0.0 search button
npx @novix-ui/cli@2.0.0 add button card --dry-run
```

**Create local imports** when you’re ready. Add `--js` for JavaScript.

```sh
npx @novix-ui/cli@2.0.0 add button card
```

This creates small files under `src/nova/ui/` that re-export the installed components. For example, in `src/App.tsx` you can now use `import { Button } from "./nova/ui/button";`. Update the React package to get component fixes.

If you used `init`, check your dependencies and generated stylesheet with `doctor`. It looks for `src/novix.css` specifically.

```sh
npx @novix-ui/cli@2.0.0 doctor
```

**Upgrading from v1?** Review the [migration guide](https://www.novixui.com/docs/release) and [CLI changes](packages/cli/README.md) before updating scripts.

## Contributor playground

The [contributor playground](playground) lets you try the components, read the code, and see your edits as you save. It runs on your computer without an account, API keys, or a database.

| Choose a section | What you’ll find |
| --- | --- |
| [React](playground/demos) | Interactive demos. Open a dialog, pick a date, or try a different button style. |
| [Catalog](packages/examples/src/data/catalog) | 918 static HTML previews grouped into 80 entries. Browse different takes on the same design. |
| [Elements](packages/examples/src/data/elements-all.ts) | 3,632 examples across 11 categories. Some include only a partial code snippet. |

The [React exports](packages/react/src/ui/index.ts) list the components you can import into your app. The catalog and gallery are separate collections of examples.

### Run the playground

You’ll need **Node.js 22.12+** and **Bun 1.5+**. Run these commands in your terminal.

```sh
git clone https://github.com/Pcmhacker-piro/novixui.git
cd novixui
bun install --frozen-lockfile
bun run dev
```

Open the local link that Vite prints in your terminal.

### Make your first edit

1. Choose **React**, press <kbd>/</kbd>, and search for **Button**.
2. Click **Add item** to see the counter change.
3. Open [playground/demos/Button.tsx](playground/demos/Button.tsx) in your editor. Change `variant="accent"` to `variant="outline"` and save.

The **Add item** button should now have an outline. Switch between light and dark mode to see how it looks in each theme.

Want to see how the button works? The [demo](playground/demos/Button.tsx) handles the counter. The [component](packages/react/src/ui/button.tsx) defines the styles, sizes, and loading state.

## Contributing

Start with the [contribution guide](CONTRIBUTING.md), then find the files for your change.

| I want to… | Start here |
| --- | --- |
| Fix a component | [Component source](packages/react/src/ui) and [tests](tests) |
| Add a live example | [React demos](playground/demos) |
| Change colors or themes | [Styles](packages/react/src/styles.css), [design tokens](packages/react/src/tokens), and [theme provider](packages/react/src/themes/theme-provider.tsx) |
| Explore icons or motion | [Icons](packages/react/src/icons) and [animations](packages/react/src/animations) |

To add a demo, create `playground/demos/ComponentName.tsx`. Import the component from `@novix-ui/react` and export your demo as the default React component. The playground picks it up automatically.

<details>
<summary><strong>Before you open a pull request</strong></summary>

Try your change in both themes and at a narrow preview width. Then run the checks from the repository root.

```sh
bun run test
bun run check:playground
bun run build:playground
bun run build
bun run check:package
bun run check:size
bunx playwright install chromium
bun run check:consumers
```

The last command installs both local package archives in a temporary app, builds it with Vite and Next.js, and tests it in Chromium. See [how to read failures](CONTRIBUTING.md#understanding-the-checks) for screenshot comparisons, accessibility checks and size limits.

Leave generated files, package archives, and credentials out of your commits.

</details>

For security issues, please follow the [security policy](SECURITY.md) and report them privately.

## License

Novix UI is available under the [MIT License](LICENSE). The license does not grant trademark rights to the Novix UI name or domain.
