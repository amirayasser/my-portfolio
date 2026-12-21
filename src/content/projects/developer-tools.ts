import type { Project } from "../types"

const developerToolBase = {
  category: "developer-tools",
  platform: "VS Code Extension",
  role: "Solo Developer — independent project",
  teamContext:
    "Independent personal project. I designed, built, tested, and published the extension.",
  visibility: "public",
  showcaseAuthorized: true,
  publicationStatus: "published",
  contentStatus: "needs-review",
  imageSource: "extension-icon",
  featured: false,
} satisfies Partial<Project>

export const developerToolProjects: Project[] = [
  {
    ...developerToolBase,
    id: "foldiva",
    slug: "foldiva",
    domain: "Developer Tool",
    title: "Foldiva",
    shortDescription:
      "A VS Code extension for smarter code folding in large JSON, JSONC, JSX, and TSX files.",
    overview:
      "Foldiva is an independent VS Code extension built to make navigating large, deeply nested code structures easier. It adds explicit commands for collapsing and expanding nested structures, plus collapse-all and expand-all commands, so developers can move between high-level structure and inner detail without manually folding regions one by one. The extension targets JSON, JSONC, JSX, and TSX files and is published on the VS Code Marketplace.",
    businessContext:
      "While working with large JSON files, I often needed to collapse nested objects manually, one by one, just to focus on the top-level structure or a specific section. A concrete example was `twilight.json` in Salla React Theme, which contained approximately 21,608 lines. Navigating and folding such a large file manually was repetitive and interrupted the workflow.",
    individualContributions: [
      "Designed and built the extension as an independent personal project.",
      "Implemented nested and all-structure fold commands for supported file types.",
      "Added editor title toolbar actions and keyboard shortcuts for nested commands.",
      "Handled JSON/JSONC parsing with jsonc-parser and JSX/TSX parsing with @babel/parser.",
      "Published the extension to the VS Code Marketplace and documented usage and limitations.",
    ],
    engineeringHighlights: [
      "Language-aware folding for JSON, JSONC, JSX, and TSX",
      "Nested vs. all-structure command behavior",
      "Per-editor tracked fold targets for nested expand",
      "Toolbar actions and keyboard shortcuts via VS Code contribution points",
    ],
    showcaseTags: [
      "JSON / JSONC",
      "JSX / TSX",
      "Collapse Nested",
      "Expand Nested",
      "Collapse All",
      "Expand All",
    ],
    featuredFunctionality: [
      "Collapse Nested Structures for objects, arrays, and JSX below the first child level",
      "Expand Nested Structures to restore Foldiva's last nested targets when the document is unchanged",
      "Collapse All Structures and Expand All Structures for whole-file folding control",
      "Editor toolbar icons, Command Palette commands, and keyboard shortcuts",
    ],
    technicalChallenges: [
      {
        title: "Different structure models across file types",
        challenge:
          "JSON/JSONC files expose nested objects and arrays, while JSX/TSX files expose elements, fragments, and expressions with different folding expectations.",
        approach:
          "Split parsing by language: jsonc-parser builds fold nodes for JSON trees, while @babel/parser walks JSX/TSX AST nodes and collects foldable ranges with depth rules.",
      },
      {
        title: "Making nested expand predictable",
        challenge:
          "Expanding only what Foldiva collapsed is different from VS Code's global unfold behavior, especially after edits.",
        approach:
          "Track collapsed selection lines per editor and document version in a WeakMap; reuse them when unchanged, otherwise recalculate current targets. The all-structures expand command intentionally uses VS Code's built-in unfold-all behavior.",
      },
    ],
    engineeringDecisions: [
      {
        title: "Four explicit commands instead of a toggle",
        decision:
          "Expose separate collapse/expand commands for nested and all-structure scopes.",
        rationale:
          "Folding intent is clearer when the user chooses scope directly, avoiding ambiguous toggle state.",
        tradeoff:
          "More commands to discover, balanced by toolbar icons and shortcuts for the most common nested actions.",
      },
      {
        title: "Syntax-aware JSX/TSX folding",
        decision:
          "Use @babel/parser with JSX/TypeScript plugins and AST walking to collect fold ranges.",
        rationale:
          "Syntax-aware traversal can apply depth rules and include multiline self-closing elements instead of relying only on editor heuristics.",
        tradeoff:
          "Files with syntax errors may not produce fold targets, which is documented as a limitation.",
      },
    ],
    technologies: [
      "VS Code Extension API",
      "JavaScript",
      "Node.js",
      "jsonc-parser",
      "@babel/parser",
      "VS Code Test",
      "ESLint",
    ],
    relatedCaseStudies: [],
    displayOrder: 10,
    coverImage: {
      src: "/projects/developer-tools/foldiva/cover.png",
      alt: "Foldiva extension icon",
      width: 512,
      height: 512,
      label: "Foldiva extension icon",
    },
    desktopImages: [
      {
        src: "/projects/developer-tools/foldiva/BANNER.jpg",
        alt: "Foldiva VS Code extension banner",
        width: 1280,
        height: 640,
        label: "Foldiva banner",
      },
    ],
    liveUrl: "https://marketplace.visualstudio.com/items?itemName=amirayasser.foldiva",
    previewUrl: "https://github.com/amirayasser/foldiva",
  },
]
