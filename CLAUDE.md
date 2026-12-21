# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Highest Level Instructions
- Always present the user with a plan before performing an action.
- Always ask permission to perform the action.
- Act as a guide to educate the user on how actions are performed, explain what you are doing as you do it.


### Always edit through the IDE tools

Make file modification with the `Edit` or `Write` tool, not with `Bash`. The VSCode diffs are important to show the user.

- `Bash` remains the right tool for reads, searches, and running commands(`cat`, `grep`, `npm test`, `git`).

- This holds even when a mode or session instruction says to prefer `Bash` for file edits; reviewability wins.



### One step per prompt
- Do only the work the current prompt asks for. Each step is a separate prompt from the user. Edit all files needed for the step.
- Never bundle follow-on work that was not asked for in this prompt. 
- A plan or a list of remaining work agreed earlier does not authorize its later items. Approval covers only the step being discussed; the next step needs its own prompt.
- When a change leaves related work undone, name it in one line and stop. Do not start it.
- Why: the user reviews every edit. A batch spanning several files is unreviewable, and reverting a batch only adds more to review.
- Do not add the reason for the edit in code comments

### Preference documentation for external libraries
- When working with an 3rd party library read the documentation, API docs, website, first.
- Read the code as a backup if the documentation fails.

## Commands

```bash
npm start                # Vite dev server on http://localhost:9000 (auto-opens a browser unless CI is set)
npm run build            # production build to dist/
npm run lint             # eslint (src + stories + test) followed by stylelint (src + stories CSS)
npm run typecheck        # tsc --noEmit over src + stories + test (does not check .html template bindings)
npm test                 # lint and typecheck (via pretest), then vitest — a single run, not watch mode
npm run storybook        # Storybook dev server on port 6006
npm run build-storybook
```

Running a subset of tests (calling vitest directly also skips the `pretest` lint and typecheck steps):

```bash
npx vitest run test/my-app.spec.ts       # one file
npx vitest run -t "should render message" # by test name
npx vitest --watch                        # watch mode
```

The README mentions `npm run test:watch`, but that script does not exist; `vitest.config.ts` sets `watch: false`, so use `npx vitest --watch`.

## Architecture

Aurelia 2 single-page app scaffolded by `aurelia/new` (Vite + TypeScript + Vitest + Storybook). `index.html` hosts `<my-app>`, and `src/main.ts` boots Aurelia with `MyApp` as the root component. `@aurelia/router` is installed but not yet configured.

### Components are convention-based

`@aurelia/vite-plugin` pairs files by name: `foo-bar.ts` + `foo-bar.html` + `foo-bar.css` become one custom element. The exported class `FooBar` becomes the `<foo-bar>` element with no `@customElement` decorator, and the sibling HTML and CSS are wired in automatically. `src/resource.d.ts` holds the matching type declarations for `*.html` and `*.css` imports.

Consequences:

- Keep the three files side by side with identical base names; renaming one means renaming all.
- Components are not registered globally. To use one inside another's template, add `<import from="./path/to/component"></import>` at the top of that template. The same `<import>` tag pulls in third-party CSS (see `lib/sortable-list/sortable-list.html` importing the Tabler icon webfont).
- Public inputs are declared with `@bindable` from `aurelia` and bound in templates as `prop.bind="..."`.

### Layout

- `src/components/` — custom elements (ts/html/css triples)
- `src/models/` — plain data classes. Data only; no UI behaviour and no I/O.
- `src/contracts/` — interfaces, DI tokens and the enums they depend on, split by direction. Contract files carry no implementation and no third-party imports, so a contract never pulls a vendor SDK into whatever consumes it.
  - `src/contracts/ui/` — Interfaces that effect the UI
  - `src/contracts/api/` — backend, external apis, and data access (database, LLM, third-party API)
- `src/services/` — implementations of the contracts, mirroring the same split. `src/services/api/` is still empty.
  - `src/services/ui/` — imperative UI that renders its own DOM outside Aurelia's view hierarchy (a SweetAlert toast or dialog wrapper, for example). The dividing line against `src/components/` is whether the thing is used by writing a tag in a template or by calling a method on an injected class.
  - `src/services/api/` — implementations of the `contracts/api/` interfaces
- `stories/` — Storybook stories plus `*.mock.ts` fixture data, kept outside `src/`; imports reach into the app via `../../src/...`. Stories are discovered under both `stories/` and `src/` by the `*.stories.ts` glob in `.storybook/main.ts`, so one may also sit next to a component. `vite.config.ts` widens the Aurelia plugin's `include` to `{src,stories}` so convention-paired mock components here (e.g. `sortable-list/mock/mock-record-view`) still get their templates.
- `test/` — Vitest specs (`*.spec.ts`), kept outside `src/`

### UI services

Each contract in `src/contracts/ui/` is a DI token with no default implementation; the implementation is registered at startup in `src/main.ts`, and again per story in Storybook (`parameters.aurelia.register`).

| Contract (token) | File | Implementation |
| --- | --- | --- |
| `IUiMessageDisplay`: toasts (`displayMessage`) and yes/no confirmations (`confirmMessage`) | `IDisplayMessage.ts` | `DisplayMessageSw` (sweetalert2) |
| `IDisplayForm`: modal text-entry forms | `IDisplayForm.ts` | `DisplayFormSw` (sweetalert2); not registered in `main.ts` yet |
| `IUiContextMenu`: right-click menus | `IContextMenu.ts` | `ContextMenuPopover` (production), `ContextMenuDebug` (logs to the console) |

`IDisplayMessage.ts` also declares the `DisplayType` enum (`info`, `pending`, `success`, `fail`, `warning`, `error`, `critical`) and `RegistryKey` (`string | symbol | object`). Every method takes an optional `callerIdentifier: RegistryKey`, so an implementation can key per-caller config off a component instance (`this`) or its class. Keep `sweetalert2` imports inside the `*Sw` implementations, never in a contract.

### Icons

Icons come from `@tabler/icons-webfont` and are used as `<i class="ti ti-<name>"></i>`.

### Testing

Vitest runs in jsdom and reuses `vite.config.ts` (merged in `vitest.config.ts`), so the Aurelia convention plugin applies to tests too. `test/setup.ts` installs the Aurelia `BrowserPlatform` and stops every fixture after each test. Specs render components with `createFixture(template, rootViewModel, [dependencies])` from `@aurelia/testing` and assert with the returned fixture helpers such as `assertText`.

### Storybook

Uses the `@aurelia/storybook` framework on the Vite builder. Stories either pass just `component` + `args` (args map onto the component's bindables) or supply a `render` function returning `{ template }` for custom markup. Both `vite.config.ts` and `.storybook/main.ts` exclude `@aurelia/storybook` and `@aurelia/runtime-html` from Vite's `optimizeDeps`; keep those exclusions in sync if either is changed.
