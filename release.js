// Single source of truth for application release metadata and release status.
export const RELEASE = Object.freeze({
  version: '3.0',
  build: '2.0.42',
  notes: "Build 2.0.42: Restricted Production service-worker cleanup to dls60-umpire-shell-* caches, preventing it from deleting Development caches. Incremented the Production shell cache to v80 for this release. Fresh app-shell downloads and atomic installation safeguards are retained. Production branding, configuration and archive behaviour, cache-first delivery, the 2.5-second timeout fallback and tested online/offline status recovery are unchanged. The DLS calculation engine is unchanged."
});
