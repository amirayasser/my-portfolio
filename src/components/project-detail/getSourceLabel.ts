export function getSourceLabel(
  source:
    | "development-screenshot"
    | "production-screenshot"
    | "archived-preview"
    | "figma-design-reference"
    | "independent-recreation"
    | "extension-icon"
    | "placeholder",
): string {
  const labels: Record<string, string> = {
    "development-screenshot": "Development screenshot",
    "production-screenshot": "Production screenshot",
    "archived-preview": "Archived preview",
    "figma-design-reference": "Figma design reference",
    "independent-recreation": "Independent recreation",
    "extension-icon": "Extension icon",
    placeholder: "Preview placeholder",
  }
  return labels[source] ?? "Preview placeholder"
}
