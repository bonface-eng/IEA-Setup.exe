# Institutional EA Desktop Application - Source Recovery

## Overview
Recovered source code for the Institutional EA Windows desktop companion application (Electron-based). This project contains all original editable source files required to build and package the `InstitutionalEA-Setup.exe` installer.

**Current Version**: 1.3.9

## Project Structure
```
IEA-Setup-Recovered/
├── app/
│   ├── electron/          # Main process, preload, cloud auth
│   ├── package.json       # Electron package manifest
│   └── ...
├── installer/
│   └── nsis/              # NSIS installer scripts (to be created)
├── scripts/               # Build and deployment scripts
├── docs/                  # Documentation
├── releases/
│   └── latest/
│       └── InstitutionalEA-Setup.exe  # Generated installer
├── resources/             # Application resources (config, MQL5 expert, assets)
└── package-lock.json      # Pinned dependency lockfile
```

## Recovered Components
- **Electron main process** (`main.cjs`): 1332-line core application managing trading engine, bridge server, Supabase authentication, Telegram pairing, and MT5 integration
- **Electron preload script** (`preload.cjs`): IPC bridge exposing 80+ controlled APIs to the renderer process
- **Cloud authentication manager** (`cloudAuthManager.cjs`): Supabase auth (password/email OAuth), DPAPI encryption, device fingerprinting, entitlement cache
- **Package configuration** (`desktop-package.json`): Electron builder/config with dependencies
- **Application resources**: settings.json, strategy_config.json, risk_config.json, instruments.json
- **MQL5 bridge expert** (`PythonBridgeEA.mq5`): MetaTrader 5 integration expert advisor
- **Build script** (`build-static.mjs`): Static asset build pipeline
- **Update configuration** (`app-update.yml`): GitHub auto-update settings

## Build Instructions
See `docs/BUILD_INSTRUCTIONS.md` for complete step-by-step build guidance.

## Installer Configuration
See `docs/INSTALLER_CONFIGURATION.md` for NSIS/windows installer details.

## License
See `LICENSE.electron.txt` (original) and `LICENSES.chromium.html` for third-party licenses.

## Quick Start
1. Install Node.js >= 18
2. Run `npm ci` to install dependencies
3. Configure Supabase credentials in `.env` (see `.env.example`)
4. Run `npm run build` followed by `npm run package` or `electron-builder`
5. Installer will be generated at `releases/latest/InstitutionalEA-Setup.exe`