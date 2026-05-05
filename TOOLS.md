# Tools and software inventory (Section 3)

This list covers software and libraries used to develop, run, and document **Personal Resource Hub**. For AI-assisted exchanges, see `AI_LOG.md`.

---

## 1. Development environment & platform

| Tool | Problem it solves | Usage / key steps |
|------|---------------------|-------------------|
| **Cursor** | Editing, navigation, integrated terminal, Git visibility, and AI-assisted coding in one workspace | Open the repo folder; edit `.vue`/`.ts` files; run scripts in the built-in terminal; use Agent/Chat for analysis and patches |
| **Node.js** | Provides the runtime for Vite, Vue tooling, and npm scripts | Install from nodejs.org; version should satisfy Vite 5 / Vue 3 toolchain expectations |
| **npm** | Installs dependencies and runs project scripts from `package.json` | `npm install`; `npm run dev`, `npm run build`, `npm run typecheck`, `npm run lint`, `npm run format` |
| **Git** | Version control, history, and collaboration | `git status`, commit, branch as needed for the assignment or team workflow |
| **Windows / PowerShell** | Host OS and shell for local commands | Paths and quoting may differ from Unix shells; use `Set-Location` or `cd` before `npm` commands |

---

## 2. AI assistance

| Tool | Problem it solves | Usage / key steps |
|------|---------------------|-------------------|
| **Cursor Agent / Composer (built-in AI)** | Accelerates code reading, refactors, documentation drafts, and structured edits while keeping changes in-repo | Ask questions in chat; request edits; review diffs before commit; optional transcript export for disclosure (`AI_LOG.md`) |

**Web search engines** (e.g. Bing, Google): not invoked via tooling in the captured sessions that produced the current feature set and docs; routine MDN / Vue / Vite lookups may still be done manually in a browser.

---

## 3. Application runtime dependency (`dependencies`)

| Package | Version (manifest) | Problem it solves | Usage / key steps |
|---------|-------------------|-------------------|-------------------|
| **vue** | `^3.4.38` | Reactive UI, SFCs, Composition API | Root app in `src/main.ts`; components under `src/components/`; `<script setup>` in `.vue` files |

---

## 4. Build, language, and styling (`devDependencies`)

| Package | Problem it solves | Usage / key steps |
|---------|---------------------|-------------------|
| **vite** | Fast dev server and optimized production builds | `npm run dev`, `npm run build`, `npm run preview`; config in `vite.config.ts` |
| **@vitejs/plugin-vue** | Compiles `.vue` single-file components in Vite | Registered in Vite config |
| **typescript** | Static typing for `.ts` and Vue SFC script blocks | `tsconfig.json`; `npm run typecheck` |
| **vue-tsc** | Type-checks Vue SFCs without emitting JS | `npm run typecheck` |
| **tailwindcss** | Utility-first styling | `tailwind.config.cjs`; directives in `src/style.css`; classes in templates |
| **postcss** | CSS pipeline for Tailwind | Used by Vite build chain |
| **autoprefixer** | Vendor prefixes for CSS | PostCSS plugin in the build |
| **eslint** | Catches common JS/TS/Vue issues | `npm run lint`; `.eslintrc.cjs` |
| **@typescript-eslint/parser** / **@typescript-eslint/eslint-plugin** | TypeScript-aware lint rules | ESLint config |
| **eslint-plugin-vue** | Vue SFC lint rules | ESLint config |
| **eslint-config-prettier** | Disables ESLint rules that conflict with Prettier | ESLint config |
| **prettier** | Opinionated code formatting | `npm run format` |

---

## 5. Quality-of-life scripts (from `package.json`)

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run typecheck` | `vue-tsc --noEmit` |
| `npm run lint` | ESLint over `.ts` and `.vue` |
| `npm run format` | Prettier write |

---

## 6. Browser (manual testing)

| Tool | Problem it solves | Usage / key steps |
|------|---------------------|-------------------|
| **Chromium-based or other modern browser** | Verify UI, responsive layout, keyboard focus, and localStorage behavior | Open the dev server URL; exercise search, categories, and persistence |

This inventory is accurate for the repository’s declared stack (`README.md`, `package.json`). Add any extra tools you use (e.g. Figma, Postman) under new subsections if required by your course or employer.
