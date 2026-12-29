# Desktop source recovery status

Source inspected: `bonface-eng/Institutional-EA` branch `main`, source tree `bdd22f6cdec23abbeab018b4086e0ac0f4aba45d`.

This directory contains recovered source artifacts copied from that repository:

- `electron/main.cjs`, `electron/preload.cjs`, and `electron/cloudAuthManager.cjs` are the Electron process sources.
- `dist/` is a copy of the production web renderer and its static assets from the source repository's `public/` directory. The main process loads `../dist/index.html`.
- The MQL5 Expert Advisor and its sound assets are under the repository-level `resources/mql5/`.
- `resources/uninstallerIcon.ico`, the MQL5 compilation workflow, static web build helper, and release publishing helper were also recovered.

## Important build limitations (not yet resolved)

This is a source recovery, not a verified Windows installer build.

1. The source repository has `desktop-reference/desktop-package.json`, which is metadata rather than a complete npm/Electron build manifest. It does not declare Electron or electron-builder, and it references the private workspace packages `@institutional-ea/chart-core` and `@institutional-ea/data-contract` without including those packages.
2. The source repository does not contain an Electron Builder/NSIS configuration file or a complete installer build pipeline. No such configuration was invented during this recovery.
3. The renderer copied to `dist/` is the production compiled browser bundle, not editable React/Vite renderer source. Its root-absolute asset paths and browser runtime assumptions have not been verified under Electron's `file://` loading.
4. The recovered `scripts/build-static.mjs` is the web deployment build helper. It expects the source web repository's root `public/`, `scripts/fingerprint-dashboard-assets.mjs`, and `scripts/seo-build.mjs`; it is not by itself an Electron packaging script.
5. The existing repository-root `package-lock.json` contains placeholder integrity/resolution values and is not a trustworthy reproducible lockfile. Do not use `npm ci` with it.
6. The MQL5 source is present, but a compiled `.ex5` artifact and a successful MetaEditor build have not been verified here.
7. No installer executable has been built, code-signed, or published as a GitHub Release by this commit.

Before distributing an installer, complete the Electron dependency/workspace recovery, add and validate the Windows packaging configuration, repair the lockfile using the intended package manager and registry access, adapt and test the renderer loading strategy, compile the MQL5 bridge, and build/test/sign the Windows installer. Live trading must remain disabled during validation.
