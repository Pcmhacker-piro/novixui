# Contributing

Start with the [contributor playground](README.md#contributor-playground) and the [pull request checklist](README.md#contributing). Use Node.js 22.12 or later and Bun 1.5 or later. Keep components independent of the hosted website and its account services. Keep snippets derived from preview data.

Add or update a demo for new component behavior. Try it with a keyboard, at a narrow width and in both themes. Keep credentials, generated files and package archives out of Git.

## Understanding the checks

Run `bun run build` before checking sizes or testing the package archives.

- **Bundle size.** `bun run check:size` measures gzip bytes for a Button imported two ways, the complete React entry and the shipped CSS. JavaScript is minified with React and React DOM external. If a limit fails, look for a new dependency or lost tree shaking. Explain any proposed [budget change](size-budgets.json) with before and after measurements.
- **Package installation.** `bun run check:consumers` needs npm registry access, Chromium and free ports 4173–4175. It installs the packed React library and CLI outside the workspace, runs the CLI, type-checks the example and builds both frameworks. Use `bun run check:consumers --project=vite` or `--project=next` to focus the browser step.
- **Appearance.** Playwright compares the [preferences demo](tests/consumer/src/app/page.tsx) against the pinned 2.0.0 release rendered in the same browser. It checks light and dark modes at 390 and 1280 pixels. Review PNGs in `test-results/` or the **component-diffs** Actions artifact on failure. Include both images with intentional design changes. Changes to the reference require explicit review.
- **Accessibility.** The demo exercises Card, Input, Switch and Button. The tests check keyboard order, theme switching, Save and Undo, page overflow, browser errors and selected WCAG A and AA rules with axe. For other components, add focused coverage and test manually with assistive technology. The independent `/accordion` fixture checks keyboard focus, Enter/Space expansion, collapse and ARIA relationships in both themes at 390 and 1280 pixels without changing the preferences snapshots. Run it after building with `bun run check:consumers --grep "accordion keyboard"` (add `--project=vite` or `--project=next` to focus one framework).

Dependabot checks the workspace, fixture dependencies and GitHub Actions weekly. Review its pull requests like any other change. The two Novix UI reference packages stay pinned for visual comparisons.

## Draft release notes

Each push to `main` runs [Draft changelog](.github/workflows/changelog.yml). Open the run summary or download the **release-notes** artifact within 14 days. To preview locally, fetch the tags with `git fetch --tags` and run `bun run changelog` in a full checkout.

The draft groups non-merge commits since the highest stable `vX.Y.Z` tag reachable from the current revision. Review the wording, breaking changes and migration steps before using the notes. This workflow has read-only repository access and never creates a tag, release or npm package.
