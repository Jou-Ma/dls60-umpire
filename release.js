// Single source of truth for application release metadata and release status.
export const RELEASE = Object.freeze({
  version: '3.0',
  build: '2.0.40',
  notes: "Build 2.0.40: Promoted the verified Development release, including the approved one-page Detailed DLS PDF layout, reconciled report structure and styling, updated Appendix A wording, and improved offline application-shell loading with cache-first delivery and a 2.5-second timeout fallback for other same-origin requests. Production branding, production-only configuration and archive behaviour are retained. The DLS calculation engine is unchanged."
});
