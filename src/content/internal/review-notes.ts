export const generalReviewNotes = [
  "All projects are team projects. Candidate individual contributions come from audits and Amira's recollection; they are not independently verified by the portfolio builder.",
  "Never claim complete project ownership, migration leadership, converter ownership, or seniority.",
  "Showcase authorization and media permissions must be confirmed by Amira before public release.",
]

export const projectReviewNotes: Record<string, string[]> = {
  
  "al-nassr": [
    "The original jersey customizer was created by others; Amira adapted related patterns elsewhere.",
    "Do not imply ownership of the jersey customization system.",
  ],
  "al-qadsiah": [
    "Confirm the exact scope of the All Players banner and player category page before publication.",
  ],
  "foldiva":[

  ],
  "booking":[

  ],
  "nextjs-kpi-dashboard": [
    "Draft only. Shared manager Git identity prevents attribution.",
    "No detailed features or outcomes until Amira confirms them. Keep hidden publicly.",
  ],
  "zid-template-kit": [
    "Do not claim original architecture; contributions are within a shared foundation.",
  ],
  "zid-zeyada": [
    "The original converter and migration strategy were led by the Tech Lead; Amira executed migration tasks and added a limited script-handling case.",
    "Approximately 600 historical purchases are user-reported, not independently verified. Keep the number out of public copy until confirmed and approved.",
    "Never imply personal support of all customers.",
    "Do not claim verified performance or deployment outcomes.",
  ],
  "salla-zeyada": [
    "Publication is reported by Amira and not independently verified.",
    "Tests and merchant settings scope should be confirmed before presenting as complete coverage.",
  ],
  "el-gaze3": [
    "Patching global Fetch/XHR carries risks; present the approach as a guarded fix, not a perfect general solution.",
    "Payment-related integration scope needs review.",
  ],
  
  "promate": [
    "Search history persistence mechanism should be confirmed before naming a storage API.",
  ],
  "warazan": [
    "Autoplay behavior varies by device; do not claim universal autoplay reliability.",
  ],
  "rybal": [
    "The OpenLayers library selection rationale is unconfirmed.",
  ],
  "arasco": [
    "Confirm which layout options are merchant-configurable versus hardcoded.",
  ],
  "el-dirah": [
    "Cross-store cart presentation scope needs review before describing cart ownership.",
  ],
  "lights": [
    "Barcode search UI integration may depend on platform-provided APIs; confirm before detailing.",
  ],
  "kail": [
    "Do not claim GSAP ownership without confirmation.",
    "Animated interactions may have been built with other approaches; verify before naming a library.",
  ],
  "turath": [
    "Loyalty redemption integration details should be confirmed before publishing outcomes.",
  ],
  "inin-theme-v2": [
    "Storybook contribution depth is unconfirmed; describe as contributions rather than ownership.",
  ],
  snoor: [
    "Confirm whether animation fixes were CSS-based or used a library.",
  ],
  levari: [
    "Default variant selection rules may be merchant-specific; confirm before generalizing.",
  ],
  matcha: [
    "iOS video modal behavior is device-specific; avoid universal performance claims.",
  ],
  elqarat: [
    "Localization fixes may depend on platform settings; confirm before detailing.",
  ],
  alasly: [
    "The theme is preparing for publication; do not claim approval or publication.",
  ],
  "shared-core": [
    "Distinguish shared team work from Amira's individual contributions.",
  ],
  "shared-store": [
    "Amira reports adapting requests and normalizing differing API responses for legacy Twig and modern Jinja storefronts.",
    "Exact adapter design and scope need review.",
    "Do not equate API normalization with normalized Redux entity state or claim original Redux architecture.",
  ],
  "shared-ui": [
    "Minor export and maintenance contribution only; do not present as major ownership.",
  ],
  onepage: [
    "The original Twig repository is separate, so modern repository history is incomplete.",
    "Group with migration experience if no useful visual preview exists.",
  ],
}

export const storyReviewNotes: Record<string, string[]> = {
  "third-party-search-interception": [
    "Keep mock/API boundary explicit. Do not present mock responses as live AI search.",
    "Host DOM integration is inherently brittle; describe selectors and capture behavior as implementation choices.",
  ],
  "external-cart-synchronization": [
    "Discuss global Fetch/XHR patch risks as considerations, not proof of a perfect fix.",
    "Avoid claiming universal detection of all external cart mutations.",
  ],
  "shared-api-compatibility": [
    "This story is a draft because the exact mapping and adapter scope are pending review.",
  ],
  "legacy-modernization": [
    "Do not claim converter, strategy, or migration leadership.",
    "Recognition is a meeting acknowledgement, not an award.",
  ],
  "production-debugging": [
    "Do not claim verified performance or deployment outcomes.",
  ],
  "client-ssr-ui-integration": [
    "The team owns the underlying SSR foundation; Amira contributed integration work.",
  ],
}
