// Single source of truth for application release metadata and release status.
export const RELEASE = Object.freeze({
  version: '3.0',
  build: '2.0.9',
  notes: "Build 2.0.9: Introduced the file-based match toolbar with editable JSON export filenames. Added PDF match report download and sharing. App and PDF reports now use the same interruption-based outcome calculation to keep the displayed result consistent. Legacy local saved-match and archive UI remains hidden; no DLS calculation-engine changes."
});
