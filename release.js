// Single source of truth for application release metadata and release status.
export const RELEASE = Object.freeze({
  version: '3.0',
  build: '2.0.1',
  notes: "Build 2.0.1: DLS match results now report the winning margin in runs when the revised target is achieved before the allocated innings expires. The pending chase-status message continues to show runs required and overs remaining. No DLS calculation-engine changes."
});
