# Desktop source recovery and verification

## Known facts

- The supplied `InstitutionalEA-Setup.exe` is a compiled Windows PE executable and an NSIS self-extracting installer.
- A compiled installer is not equivalent to its original source repository.
- The public `bonface-eng/Institutional-EA` repository currently exposes a web application package whose root `package.json` identifies it as `institutional-ea-web`; it does not establish that the matching Electron desktop source is present.
- The supplied installer must be matched to a source revision using version metadata, package metadata, build configuration, and reproducible output checks before it can be maintained safely.

## Required recovery sequence

1. Identify the exact desktop application source repository and commit used to build the supplied installer.
2. Recover the complete source tree, lockfile, Electron main/preload code, assets, build scripts, and installer configuration.
3. Inspect installer contents as an archive only; do not execute an unverified installer.
4. Compare application version, architecture, product identifiers, resources, and embedded metadata with the source.
5. Build in a clean Windows environment using documented Node.js and package-manager versions.
6. Run automated tests and verify the packaged installer installs, launches, updates, and uninstalls as intended.
7. Verify that authentication, Supabase ownership/entitlement checks, and safe trading defaults are unchanged.
8. Publish the tested installer as a versioned GitHub Release asset and update `releases/latest/InstitutionalEA-Setup.exe` only after approval.

## Current blocker

The exact matching editable desktop source has not yet been located or validated. Do not fabricate source files from the compiled executable, and do not label recovered runtime bundles as original source.
