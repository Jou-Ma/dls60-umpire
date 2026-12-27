// Single source of truth for application release metadata and release status.
export const RELEASE = Object.freeze({
  version: '3.0',
  build: '2.0.41',
  notes: "Build 2.0.41: Incremented the Production service-worker shell cache to v79 for this release and forced fresh network retrieval of every application-shell asset during service-worker installation using cache: reload. Installation remains atomic: if any required shell asset fails to download, the new service worker cannot activate and the previous working version remains available. Retained Production branding, configuration and archive behaviour, cache-first application-shell delivery, the 2.5-second timeout fallback for other same-origin requests, and the tested online/offline status recovery. The DLS calculation engine is unchanged."
});
