// Single source of truth for application release metadata and release status.
export const RELEASE = Object.freeze({
  version: '3.0',
  build: '2.0.0',
  notes: "Build 2.0.0: introduced a live chase-status message in the Second Innings Target summary. Before the target is achieved, the summary displays the runs still required and overs remaining. When the target is achieved or the innings is complete, the existing match-result wording is retained. No DLS calculation-engine changes."
});
