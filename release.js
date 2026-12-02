// Single source of truth for application release metadata and release status.
export const RELEASE = Object.freeze({
  version: '2.0',
  build: '1.0.18',
  notes: "Build 1.0.18: centralised release metadata. The footer and release status now read the Version and Build number from one release definition, eliminating separately hardcoded version strings. V2.0 calculation and match functionality remain unchanged. This is a maintenance correction to the V2.0 release; future feature development remains Version 3.0, using the Build 2.x.x numbering series. The V2.0 calculation engine has been validated against selected outputs from the supplied ICC DLS 6.0 application, including multi-interruption cases and over-by-over / ball-by-ball tables. These are targeted validation scenarios, not exhaustive verification of every possible input combination. For official match decisions, use the authorised DLS application and follow the applicable playing conditions."
});
