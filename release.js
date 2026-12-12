// Single source of truth for application release metadata and release status.
export const RELEASE = Object.freeze({
  version: '3.0',
  build: '2.0.11',
  notes: "Build 2.0.10: Corrected second-innings interruption handling so that when all remaining overs are abandoned, a result already achieved at the stoppage is reported as a match result, even if the minimum overs requirement has not been met. When overs lost is left blank, the app continues to show the provisional current DLS position. Also includes the file-based match toolbar with editable JSON export filenames, PDF match report download and sharing, and consistent interruption-based outcomes in app and PDF reports. Legacy local saved-match and archive UI remains hidden. First-innings all-remaining-overs abandonment now displays the revised target and allocated second-innings overs. Build 2.0.11: Always display the revised-target card after a successful calculation, including matches with first-innings interruptions only."
});
