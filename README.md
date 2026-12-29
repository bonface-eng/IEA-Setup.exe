# IEA Setup.exe

Windows installer and reproducible source workspace for Institutional EA.

## Repository purpose

This repository is intended to hold the editable Windows desktop application source, build configuration, installer scripts, tests, and distributable setup packages for Institutional EA.

## Important source-of-truth rule

The compiled `.exe` installer is a build artifact, not the original editable source. Extracting an installer may recover installed runtime files, but it does not reliably reconstruct the original source code, build configuration, or project history.

The source must be recovered from the matching desktop application project and verified against the uploaded installer before a reproducible installer can be published.

## Planned layout

- `app/` — editable desktop application source
- `installer/` — installer scripts and packaging configuration
- `tests/` — automated checks for the desktop package
- `releases/latest/` — current approved Windows installer
- `docs/` — build, signing, release, and recovery documentation

## Installer replacement policy

The latest approved installer will be stored at `releases/latest/InstitutionalEA-Setup.exe`. Each release must be built from the committed source, tested, versioned, and then replace the previous file at that path. Keep immutable versioned release assets in GitHub Releases rather than relying on Git history for large binaries.

## Safety

- Do not execute an unverified installer during source recovery.
- Do not commit credentials, private keys, signing certificates, API secrets, or environment files.
- Preserve the existing Institutional EA entitlement and account-ownership checks.
- Keep live trading disabled by default; installer work must not enable or alter trading behavior.

## Current status

Repository bootstrap only. The original editable desktop source has not yet been verified in this repository. Do not treat the uploaded installer as source code or claim a reproducible build until the source and build process are recovered and tested.
