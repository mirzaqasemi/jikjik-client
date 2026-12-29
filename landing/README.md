# JikJik landing

A standalone bilingual React showcase for JikJik, in the same repository as the chat client. The landing build has no Matrix SDK, API, authentication or Docker dependency. Its screenshots are static images of the real app using local sample conversations.

## Local development

From the repository root, using the existing Node 24 / pnpm 10 toolchain:

```sh
pnpm install --frozen-lockfile
pnpm landing:dev
```

Open http://127.0.0.1:5180. These commands share the repository's dependencies and lockfile; the landing does not require a separate install.

```sh
pnpm landing:lint
pnpm landing:build
pnpm landing:preview
```

The independent production output is `landing/dist`; preview is on port 4180. Existing app commands and routes keep their original behavior.

## GitHub Pages

1. Push the reviewed changes to the repository. The workflow validates pull requests and builds/deploys landing changes on `main`. If your default branch has another name, update the `push.branches` entry in `.github/workflows/landing.yml`.
2. In the repository, open **Settings → Pages → Build and deployment** and choose **GitHub Actions** as the source.
3. Run **JikJik landing** from Actions, or push a landing change to `main`.
4. Check the deployment URL returned by the workflow. With the current origin, the expected project URL is `https://mirzaqasemi.github.io/jikjik-client/`.

The build uses relative asset paths, so it works at a project subdirectory or a custom-domain root. The page uses fragment anchors instead of client routes, avoiding refresh/404 routing issues on Pages. Actual publication requires a successful workflow run; local implementation alone does not publish the website.

## Content and screenshots

- `src/content.ts`: complete English and Persian copy. English is always the initial language; the switch updates `lang`, direction, title and description.
- `src/App.tsx`: page sections and links.
- `src/ScreenshotViewer.tsx`: feature galleries, thumbnails, zoom, panning and focus handling.
- `src/Skills.tsx`: six keyboard-accessible technology tabs and project-specific explanations.
- `src/screenshots.ts`: real dimensions, responsive variants and thumbnails for 14 captures.
- `src/styles.css`: Tailwind setup, brand tokens, responsive styles and reduced-motion behavior.
- `public/images/`: app icon and real app captures. See [asset provenance](docs/assets.md).
- `public/fonts/`: self-hosted Figtree and Vazirmatn with their license files.

To refresh screenshots, run the original app and local Matrix server using the root README. Use an agent-owned isolated browser and fictional sample accounts only. Capture desktop at 1280 × 800 and phone at 390 × 844 with 3× pixel density; capture dialogs directly. Export responsive WebP files and 160px thumbnails, update `src/screenshots.ts` with the exact source dimensions, and update `docs/assets.md`. Keep unused full-size source files outside `public/`. Do not substitute reconstructed interfaces for screenshots. `check-assets.mjs` verifies every required image before a build.

The enlarged view offers distinct chat, group and profile galleries, 1–5× zoom, and native touch scrolling or mouse dragging. It supports focus containment, Escape, a labeled close button, backdrop dismissal, scroll locking and focus restoration. Mobile navigation closes on Escape or an outside tap. Skill tabs support arrow keys, Home and End.

Page scrolling uses native wheel, touch and trackpad behavior; anchor navigation is smooth. Reveals run once when the section enters view. The mascot blinks, nods and moves its wings with interpolated poses. Both respond immediately to reduced-motion changes. Test in both languages after changes.

`index.html` contains absolute Open Graph and Twitter image URLs for the expected GitHub Pages address. Update those URLs when moving the repository or using a custom domain.
