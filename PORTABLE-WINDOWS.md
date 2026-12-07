# Electronic Cricket Toolkit — Portable Windows x64

This edition is built as a single Windows x64 portable executable. It does not install the application or require a separately installed browser or Node.js runtime.

## Running

1. Copy `Electronic-Cricket-Toolkit-Portable-<version>-x64.exe` to a writable folder on a USB flash drive.
2. Double-click the executable.
3. Work offline. No network connection is required for local calculations.
4. Exported JSON and CSV files are written beside the portable executable.
5. Use the normal Load Match from File control to import JSON files from the USB drive or another location.
6. Close the Toolkit before removing the flash drive.

## Data and safety

- The portable executable uses its own Chromium runtime.
- Export files are written to the directory containing the portable executable, not the temporary extraction directory.
- A write-protected or full drive produces an explicit error rather than a success message.
- Keep backups of match files. Removing a USB drive while an export is being written can corrupt that file.
- The existing browser/PWA editions remain independent.

## Build

On Windows with Node.js installed:

```powershell
npm install
npm run build:portable
```

The executable is produced under `dist\`. GitHub Actions also builds it on the `portable-client` branch and publishes it as a workflow artifact for testing.
