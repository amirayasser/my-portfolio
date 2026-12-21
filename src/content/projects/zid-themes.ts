import { tr } from "framer-motion/client"
import type { Project } from "../types"

const zidTechnologies = [
  "React",
  "JavaScript",
  "Vite",
  "Zid SDK",
  "Twig/Jinja",
]

const zidBase = {
  category: "zid-themes",
  platform: "Zid",
  role: "Frontend Engineer — contributor",
  teamContext:
    "Team-owned Zid storefront theme. I contributed individual features and fixes within a shared codebase; the theme architecture and original patterns were owned by the wider team.",
  visibility: "public",
  showcaseAuthorized: true,
  publicationStatus: "unknown",
  contentStatus: "needs-review",
  imageSource: "placeholder",
  technologies: zidTechnologies,
  featured: false,
} satisfies Partial<Project>

export const zidThemeProjects: Project[] = [
  {
    ...zidBase,
    id: "al-nassr",
    slug: "al-nassr",
    domain: "Sports",
    title: "Al Nassr",
    shortDescription:
      "Sports storefront with jersey customization extensions, cart and MiniCart work, conditional price visibility, and responsive fixes.",
    overview:
      "Al Nassr is a sports club storefront on Zid featuring jersey customization extensions, conditional pricing, and a responsive shopping flow.",
    individualContributions: [
      "Implemented cart and MiniCart updates.",
      "Added conditional price visibility based on configuration.",
      "Fixed add-to-cart behavior and related edge cases.",
      "Built and refined responsive storefront components.",
      "Contributed to Twig-to-Jinja migration.",
    ],
    engineeringHighlights: [
      "Cart and MiniCart state handling",
      "Conditional pricing visibility",
      "Responsive component refinement",
      "Twig-to-Jinja migration",
    ],
    relatedCaseStudies: ["legacy-modernization"],
    displayOrder: 10,
    featured: true,
    featuredOrder: 2,
    imageSource: "production-screenshot",
    coverImage: {
      src: "/projects/zid-themes/al-nassr/home-full.jpeg",
      alt: "Al Nassr storefront homepage on store.alnassr.sa",
      label: "Al Nassr — homepage",
      width: 1794,
      height: 6390,
    },
    fullPageImage: {
      src: "/projects/zid-themes/al-nassr/home-full.jpeg",
      alt: "Al Nassr storefront full-page screenshot",
      label: "Al Nassr — full page",
      width: 1794,
      height: 6390,
    },
    mobileImages:[{ src: "/projects/zid-themes/al-nassr/mobile.jpg", alt: "Al Nassr storefront full-page screenshot", label: "Al Nassr — full page", width: 1794, height: 6390 }],
    liveUrl: "https://store.alnassr.sa/",
    gallerySections: [
      {
        kind: "long-page",
        title: "Full-page storefront preview",
        description: "Scrollable desktop capture of the production storefront on store.alnassr.sa.",
        media: {
          src: "/projects/zid-themes/al-nassr/home-full.jpeg",
          alt: "Al Nassr storefront full-page screenshot",
          label: "Al Nassr — full page",
          width: 1794,
          height: 6390,
        },
      },
    ],
  },
  {
    ...zidBase,
    id: "al-qadsiah",
    slug: "al-qadsiah",
    domain: "Sports",
    liveUrl: "https://store.alqadsiah.com/en-sa/",
    title: "Al Qadsiah",
    shortDescription:
      "Sports storefront with player showcase, metafield-driven cards, size chart, and category browsing.",
    overview:
      "Al Qadsiah is a sports club storefront on Zid centered on player showcases, metafield-driven product cards, and dedicated category browsing.",
    individualContributions: [
      "Built the All Players banner.",
      "Developed the player category page.",
      "Implemented metafield-driven player cards.",
      "Built the size chart interface.",
      "Adapted the price slider and tag controls.",
      "Contributed to Twig-to-Jinja migration.",
    ],
    engineeringHighlights: [
      "Metafield-driven content cards",
      "Player category browsing",
      "Size chart interface",
      "Price slider and tag controls",
    ],
    relatedCaseStudies: ["advanced-ui-engineering", "legacy-modernization"],
    displayOrder: 20,
    featured: true,
    featuredOrder: 3,
    imageSource: "production-screenshot",
    coverImage: {
      src: "/projects/zid-themes/al-qadsiah/desktop.jpeg",
      alt: "Al qadsiah storefront homepage on store.qadsiah.sa",
      label: "Al qadsiah — homepage",
      width: 1794,
      height: 7533,
    },
    fullPageImage: {
      src: "/projects/zid-themes/al-qadsiah/desktop.jpeg",
      alt: "Al qadsiah storefront full-page screenshot",
      label: "Al qadsiah — full page",
      width: 1794,
      height: 7533,
    },
    desktopImages: [
      { src: "/projects/zid-themes/al-qadsiah/customize-ur-jersy-feature.jpg", alt: "Al Qadsiah jersey customization feature", label: "Jersey customization", width: 1767, height: 926 },
      { src: "/projects/zid-themes/al-qadsiah/membership-page.jpeg", alt: "Al Qadsiah membership page", label: "Membership page", width: 1562, height: 3387 },
    ],
    mobileImages: [
      { src: "/projects/zid-themes/al-qadsiah/mobile.jpeg", alt: "Al Qadsiah mobile homepage", label: "Mobile homepage", width: 440, height: 7965 },
      { src: "/projects/zid-themes/al-qadsiah/mobile-product-page.jpeg", alt: "Al Qadsiah mobile product page", label: "Mobile product page", width: 360, height: 3811 },
    ],
    // Device showcase pair: desktop + mobile captures of the same homepage.
    showcasePair: {
      desktop: {
        src: "/projects/zid-themes/al-qadsiah/desktop.jpeg",
        alt: "Al qadsiah storefront homepage on store.qadsiah.sa",
        label: "Al qadsiah — homepage",
        width: 1794,
        height: 7533,
      },
      mobile: { src: "/projects/zid-themes/al-qadsiah/mobile.jpeg", alt: "Al Qadsiah mobile homepage", label: "Mobile homepage", width: 440, height: 7965 },
    },
    gallerySections: [
      {
        kind: "pages",
        title: "Internal pages",
        description: "Additional desktop and mobile storefront views captured from production.",
        items: [
          { src: "/projects/zid-themes/al-qadsiah/membership-page.jpeg", alt: "Al Qadsiah membership page", label: "Membership page (Desktop)", width: 1562, height: 3387 },
          { src: "/projects/zid-themes/al-qadsiah/mobile-product-page.jpeg", alt: "Al Qadsiah mobile product page", label: "Product page (Mobile)", width: 360, height: 3811 },
        ],
      },
      {
        kind: "long-page",
        title: "Full-page storefront preview",
        description: "Scrollable desktop capture of the production homepage.",
        media: {
          src: "/projects/zid-themes/al-qadsiah/desktop.jpeg",
          alt: "Al qadsiah storefront full-page screenshot",
          label: "Al qadsiah — full page",
          width: 1794,
          height: 7533,
        },
      },
      {
        kind: "secondary",
        title: "Supporting captures",
        description: "Additional storefront context; jersey customization ownership is unconfirmed for this slug.",
        items: [
          { src: "/projects/zid-themes/al-qadsiah/customize-ur-jersy-feature.jpg", alt: "Al Qadsiah jersey customization feature", label: "Jersey customization reference", width: 1767, height: 926 },
        ],
      },
    ],
  },
  {
    ...zidBase,
    id: "kail",
    slug: "kail",
    domain: "Specialty Coffee",
    accentColor: "var(--ql-olive-soft)",
    // Assets — save to public/projects/zid-themes/kail/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    liveUrl: "https://kail.sa",
    // previewUrl: "https://...",
    // coverImage: { src: "/projects/zid-themes/kail/cover.webp", alt: "Kail cover", width: 1440, height: 900 },
    fullPageImage: { src: "/projects/zid-themes/kail/desktop.jpeg", alt: "Kail full page", width: 1440, height: 3600 },
    desktopImages: [{ src: "/projects/zid-themes/kail/desktop.jpeg", alt: "Kail desktop", width: 1440, height: 900 }
     ],
    mobileImages: [{ src: "/projects/zid-themes/kail/mobile.jpeg", alt: "Kail mobile", width: 390, height: 844 }, 
    {
      src:'/projects/zid-themes/kail/product-card.png',alt:"Kail product card",width:390,height:844
    },{
      src:'/projects/zid-themes/kail/hovered-product-card.png',alt:"Kail  hovered product card",width:390,height:844
    }],
    // videos: [{ src: "/projects/zid-themes/kail/feature-demo.mp4", title: "Kail demo" }],
    title: "Kail",
    shortDescription:
      "Specialty coffee storefront with expressive visual UI, animated interactions, and configurable product cards.",
    overview:
      "Kail is a specialty coffee storefront on Zid built around a calm, atmospheric brand identity. The theme pairs storytelling with custom interactive UI, flexible product presentation, and a responsive shopping experience.",
    individualContributions: [
      "Rebuilt the product page according to client requirements.",
      "Built the animated hover button.",
      "Developed two product card variants.",
      "Implemented the Visit Us section.",
      "Added the scroll-triggered logo behavior.",
      "Built custom pagination.",
      "Implemented conditional product fields.",
      "Contributed responsive UI refinements and Twig-to-Jinja migration.",
    ],
    engineeringHighlights: [
      "Product card variants",
      "Animated hover interaction",
      "Scroll-triggered logo",
      "Conditional product fields",
      "Custom pagination",
    ],
    relatedCaseStudies: [
      "advanced-ui-engineering",
      "dynamic-product-configuration",
      "legacy-modernization",
    ],
    displayOrder: 130,
    featured: false,
    featuredOrder: 4,
  },
  {
    ...zidBase,
    id: "promate",
    slug: "promate",
    domain: "Mobile & Accessories",
    title: "Promate",
    shortDescription:
      "Mobile and electronics accessories storefront with rich inline search, persistent history, and configurable navigation.",
    overview:
      "Promate is a mobile and electronics accessories storefront on Zid designed for fast catalog discovery, pairing debounced inline search with persistent history and configurable mega-menu navigation.",
    individualContributions: [
      "Implemented debounced product search.",
      "Added persistent search history.",
      "Integrated categories and suggested keywords.",
      "Built the brands showcase.",
      "Built configurable storefront sections.",
      "Implemented the mega menu and recursive category flattening.",
    ],
    engineeringHighlights: [
      "Debounced inline search",
      "Persistent search history",
      "Recursive category flattening",
      "Configurable sections and mega menu",
    ],
    relatedCaseStudies: ["advanced-ui-engineering"],
    displayOrder: 40,
    featured: false,
    featuredOrder: 5,
    imageSource: "production-screenshot",
    coverImage: {
      src: "/projects/zid-themes/promate/hero-desktop.webp",
      alt: "Promate storefront homepage on store.promate.sa",
      label: "Promate — homepage",
      width: 1440,
      height: 1656,
    },
    fullPageImage: {
      src: "/projects/zid-themes/promate/desktop.jpeg",
      alt: "Promate storefront full-page screenshot",
      label: "Promate — full page",
      width: 1794,
      height: 24856,
    },
    gallerySections: [
      {
        kind: "long-page",
        title: "Full-page storefront preview",
        description: "Fixed-height scrollable preview of the full desktop storefront (1794×24856).",
        media: {
          src: "/projects/zid-themes/promate/desktop.jpeg",
          alt: "Promate storefront full-page screenshot",
          label: "Promate — full page",
          width: 1794,
          height: 24856,
        },
      },
    ],
  },
  {
    ...zidBase,
    id: "warazan",
    slug: "warazan",
    domain: "Fashion",
    title: "Warazan",
    shortDescription:
      "Fashion storefront with an interactive reels viewer, responsive overlays, and infinite scroll.",
    overview:
      "Warazan is a fashion storefront on Zid built around visual discovery, featuring an interactive reels viewer, full-screen responsive overlays, and smooth infinite-scroll browsing.",
    individualContributions: [
      "Built the reels viewer.",
      "Implemented the full-screen responsive overlay.",
      "Added a body scroll lock hook.",
      "Fixed autoplay behavior.",
      "Implemented IntersectionObserver infinite scroll.",
      "Contributed header and navigation work.",
    ],
    engineeringHighlights: [
      "Interactive reels viewer",
      "Full-screen overlay and scroll lock",
      "Autoplay debugging",
      "IntersectionObserver infinite scroll",
    ],
    relatedCaseStudies: ["interactive-reels", "advanced-ui-engineering"],
    displayOrder: 50,
    imageSource: "development-screenshot",
    coverImage: {
      src: "/projects/zid-themes/warazan/hero-desktop.webp",
      alt: "Warazan storefront homepage",
      label: "Warazan — homepage",
      width: 1440,
      height: 1656,
    },
    fullPageImage: {
      src: "/projects/zid-themes/warazan/full-home-scroll.webp",
      alt: "Warazan storefront full-page screenshot",
      label: "Warazan — full page",
      width: 1440,
      height: 9693,
    },
    desktopImages: [
      { src: "/projects/zid-themes/warazan/product-page.jpg", alt: "Warazan product page", label: "Product page", width: 1440, height: 3179 },
      { src: "/projects/zid-themes/warazan/header.jpg", alt: "Warazan header design", label: "Header", width: 5760, height: 4096 },
      { src: "/projects/zid-themes/warazan/quick-view.jpg", alt: "Warazan quick view", label: "Quick view", width: 5760, height: 4096 },
      { src: "/projects/zid-themes/warazan/pop-up-ad.jpg", alt: "Warazan pop-up ad", label: "Pop-up ad", width: 5760, height: 4096 },
    ],
    mobileImages:[
      {src:"/projects/zid-themes/warazan/mobile.jpg", alt:"Warazan mobile design", label:"Mobile design", width:1440, height:3179},
    ],
    gallerySections: [
      {
        kind: "feature",
        title: "Header & quick-view modal",
        description: "Key storefront interactions captured from development builds.",
        items: [
          {
            media: { src: "/projects/zid-themes/warazan/header.jpg", alt: "Warazan header design", label: "Header & navigation", width: 5760, height: 4096 },
            title: "Header & navigation",
            description: "Storefront header layout and navigation structure.",
          },
          {
            media: { src: "/projects/zid-themes/warazan/quick-view.jpg", alt: "Warazan quick view", label: "Quick view modal", width: 5760, height: 4096 },
            title: "Quick-view modal",
            description: "Implemented product quick-view overlay.",
          },
        ],
      },
      {
        kind: "pages",
        title: "Product page",
        items: [
          { src: "/projects/zid-themes/warazan/product-page.jpg", alt: "Warazan product page", label: "Product page (Desktop)", width: 1440, height: 3179 },
        ],
      },
      {
        kind: "long-page",
        title: "Full-page storefront preview",
        description: "Optimized scrollable preview of the full homepage.",
        media: {
          src: "/projects/zid-themes/warazan/full-home-scroll.webp",
          alt: "Warazan storefront full-page screenshot",
          label: "Warazan — full page",
          width: 1440,
          height: 9693,
        },
      },
      {
        kind: "secondary",
        title: "Additional captures",
        items: [
          { src: "/projects/zid-themes/warazan/pop-up-ad.jpg", alt: "Warazan pop-up ad", label: "Pop-up ad", width: 5760, height: 4096 },
        ],
      },
    ],
  },
  {
    ...zidBase,
    id: "rybal",
    slug: "rybal",
    domain: "Home & Cleaning",
    title: "Rybal",
    shortDescription:
      "Home and cleaning supplies storefront with an interactive store map, dual-handle price slider, image zoom, and cart refinements.",
    overview:
      "Rybal is a home and cleaning supplies storefront on Zid featuring store-location discovery via an interactive map, price-range filtering, high-resolution product zoom, and a responsive cart.",
    individualContributions: [
      "Integrated the OpenLayers map.",
      "Built the dual-handle price range slider.",
      "Implemented the image zoom dialog.",
      "Built the product gallery and upsell sections.",
      "Refined the responsive cart.",
    ],
    engineeringHighlights: [
      "OpenLayers map integration",
      "Dual-handle price slider",
      "Image zoom dialog",
      "Responsive cart",
    ],
    relatedCaseStudies: ["advanced-ui-engineering"],
    displayOrder: 60,
    imageSource: "development-screenshot",
    coverImage: {
      src: "/projects/zid-themes/rybal/ribalherosection.jpg",
      alt: "Rybal storefront hero section",
      label: "Rybal — hero section",
      width: 1920,
      height: 1080,
    },
    fullPageImage: {
      src: "/projects/zid-themes/rybal/home.jpg",
      alt: "Rybal storefront full-page screenshot",
      label: "Rybal — full page",
      width: 750,
      height: 19280,
    },
    desktopImages: [
      { src: "/projects/zid-themes/rybal/cart.jpg", alt: "Rybal cart page", label: "Cart", width: 2880, height: 3404 },
      { src: "/projects/zid-themes/rybal/cart-1.png", alt: "Rybal cart view", label: "Cart view", width: 2880, height: 1712 },
      { src: "/projects/zid-themes/rybal/product-details.jpg", alt: "Rybal product details page", label: "Product details", width: 2880, height: 19168 },
      { src: "/projects/zid-themes/rybal/ribal-productdetails.jpg", alt: "Rybal product details", label: "Product details view", width: 1920, height: 1080 },
    ],
    mobileImages: [
      { src: "/projects/zid-themes/rybal/cart-modal.png", alt: "Rybal mobile cart modal", label: "Cart modal", width: 375, height: 812 },
      { src: "/projects/zid-themes/rybal/cart-2.png", alt: "Rybal mobile cart", label: "Mobile cart", width: 375, height: 2387 },
      { src: "/projects/zid-themes/rybal/product-details-1.jpg", alt: "Rybal mobile product details", label: "Mobile product details", width: 375, height: 7549 },
      { src: "/projects/zid-themes/rybal/product-details-2.png", alt: "Rybal mobile product detail view", label: "Mobile product page (top)", width: 375, height: 812 },
      { src: "/projects/zid-themes/rybal/product-details-3.png", alt: "Rybal mobile product detail view with back-in-stock modal", label: "Back-in-stock modal open", width: 375, height: 812 },
      { src: "/projects/zid-themes/rybal/ribal-productdetailsmobile.png", alt: "Rybal mobile product details", label: "Mobile product details", width: 370, height: 801 },
      { src: "/projects/zid-themes/rybal/ribal-productdetailssimilarprods.png", alt: "Rybal similar products on mobile", label: "Similar products", width: 440, height: 798 },
    ],
    showcasePair: {
      desktop: {
        src: "/projects/zid-themes/rybal/ribalherosection.jpg",
        alt: "Rybal storefront hero section",
        label: "Hero section",
        width: 1920,
        height: 1080,
      },
      mobile: {
        src: "/projects/zid-themes/rybal/product-details-2.png",
        alt: "Rybal mobile product detail view",
        label: "Product page (top)",
        width: 375,
        height: 812,
      },
    },
    gallerySections: [
      {
        kind: "comparison",
        title: "Product page interactive state",
        description: "Same mobile product page comparing the default top view against the back-in-stock modal state.",
        states: [
          {
            media: { src: "/projects/zid-themes/rybal/product-details-2.png", alt: "Rybal mobile product page top", label: "Default state", width: 375, height: 812 },
            stateLabel: "Default view",
            description: "Product gallery and pricing header.",
          },
          {
            media: { src: "/projects/zid-themes/rybal/product-details-3.png", alt: "Rybal mobile product page with back-in-stock modal open", label: "Modal open", width: 375, height: 812 },
            stateLabel: "Back-in-stock modal",
            description: "Interactive notification dialog open over the product view.",
          },
        ],
      },
      {
        kind: "pages",
        title: "Internal pages & responsive cart",
        description: "Desktop and mobile product and cart screens.",
        items: [
          { src: "/projects/zid-themes/rybal/ribal-productdetails.jpg", alt: "Rybal product details", label: "Product details (Desktop)", width: 1920, height: 1080 },
          { src: "/projects/zid-themes/rybal/cart-1.png", alt: "Rybal cart view", label: "Cart (Desktop)", width: 2880, height: 1712 },
          { src: "/projects/zid-themes/rybal/cart-2.png", alt: "Rybal mobile cart", label: "Cart (Mobile)", width: 375, height: 2387 },
          { src: "/projects/zid-themes/rybal/ribal-productdetailssimilarprods.png", alt: "Rybal similar products on mobile", label: "Similar products (Mobile)", width: 440, height: 798 },
        ],
      },
      {
        kind: "long-page",
        title: "Mobile storefront full-page preview",
        description: "Scrollable mobile-width capture of the full homepage.",
        media: {
          src: "/projects/zid-themes/rybal/home.jpg",
          alt: "Rybal storefront full-page screenshot",
          label: "Rybal — mobile full page",
          width: 750,
          height: 19280,
        },
      },
      {
        kind: "secondary",
        title: "Additional captures",
        description: "Full-page product captures and cart modal states accessible in the lightbox.",
        items: [
          { src: "/projects/zid-themes/rybal/cart-modal.png", alt: "Rybal mobile cart modal", label: "Cart modal (Mobile)", width: 375, height: 812 },
          { src: "/projects/zid-themes/rybal/cart.jpg", alt: "Rybal cart page", label: "Full cart page (Desktop)", width: 2880, height: 3404 },
          { src: "/projects/zid-themes/rybal/product-details.jpg", alt: "Rybal product details page", label: "Full product page (Desktop)", width: 2880, height: 19168 },
          { src: "/projects/zid-themes/rybal/product-details-1.jpg", alt: "Rybal mobile product details", label: "Full product page (Mobile)", width: 375, height: 7549 },
        ],
      },
    ],
  },
  {
    ...zidBase,
    id: "arasco",
    slug: "arasco",
    domain: "Agriculture",
    liveUrl: "https://shop.al-emar.com/",
    title: "Arasco",
    shortDescription:
      "Agricultural products storefront with configurable product grids, animated accents, and countdown offers.",
    overview:
      "Arasco is an agricultural products storefront on Zid built around structured, configurable catalog layouts, promotional offer countdowns, and detailed product specification tables.",
    individualContributions: [
      "Built the configurable product grid with contained/fluid and grid/slider options.",
      "Implemented row-by-row reveal.",
      "Added the animated category border.",
      "Built the offer countdown.",
      "Implemented the product variable table.",
    ],
    engineeringHighlights: [
      "Configurable product grid",
      "Row-by-row reveal",
      "Animated category border",
      "Offer countdown",
    ],
    relatedCaseStudies: ["advanced-ui-engineering"],
    displayOrder: 120,
    imageSource: "production-screenshot",
    coverImage: {
      src: "/projects/zid-themes/arasco/desktop.jpeg",
      alt: "Arasco storefront homepage on shop.al-emar.com",
      label: "Arasco — homepage",
      width: 1794,
      height: 3473,
    },
    fullPageImage: {
      src: "/projects/zid-themes/arasco/desktop.jpeg",
      alt: "Arasco storefront full-page screenshot",
      label: "Arasco — full page",
      width: 1794,
      height: 3473,
    },
    gallerySections: [
      {
        kind: "long-page",
        title: "Full-page storefront preview",
        description: "Scrollable desktop capture of the production storefront on shop.al-emar.com.",
        media: {
          src: "/projects/zid-themes/arasco/desktop.jpeg",
          alt: "Arasco storefront full-page screenshot",
          label: "Arasco — full page",
          width: 1794,
          height: 3473,
        },
      },
    ],
  },
  {
    ...zidBase,
    id: "el-dirah",
    slug: "el-dirah",
    domain: "Saudi Marketplace",
    // Assets — save to public/projects/zid-themes/el-dirah/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    liveUrl: "https://dirahmarkets.com/",
    featured:true,
    featuredOrder:4,
    // previewUrl: "https://...",
    coverImage: { src: "/projects/zid-themes/el-dirah/cover.jpg", alt: "El Dirah cover", width: 1440, height: 900 },
    fullPageImage: { src: "/projects/zid-themes/el-dirah/desktop.jpg", alt: "El Dirah full page", width: 1440, height: 3600 },
    desktopImages: [
      { src: "/projects/zid-themes/el-dirah/desktop.jpg", alt: "El Dirah desktop", label: "Marketplace home", width: 1440, height: 900 },
      { src: "/projects/zid-themes/el-dirah/all stores.png", alt: "El Dirah all stores", label: "All stores", width: 1440, height: 900 },
      { src: "/projects/zid-themes/el-dirah/Store profile page.jpg", alt: "El Dirah store profile page", label: "Store profile", width: 1440, height: 900 },
      { src: "/projects/zid-themes/el-dirah/all products.jpg", alt: "El Dirah all products", label: "All products", width: 1440, height: 900 },
      { src: "/projects/zid-themes/el-dirah/all products for store.jpg", alt: "El Dirah store products", label: "Store products", width: 1440, height: 900 },
      { src: "/projects/zid-themes/el-dirah/product page.jpg", alt: "El Dirah product page", label: "Product page", width: 1440, height: 900 },
      { src: "/projects/zid-themes/el-dirah/profile.png", alt: "El Dirah customer profile", label: "Profile", width: 1440, height: 900 },
      { src: "/projects/zid-themes/el-dirah/side menu.png", alt: "El Dirah side menu", label: "Side menu", width: 1440, height: 900 },
    ],
    mobileImages: [{ src: "/projects/zid-themes/el-dirah/mobile.jpg", alt: "El Dirah mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/zid-themes/el-dirah/feature-demo.mp4", title: "El Dirah demo" }],
    title: "El Dirah",
    shortDescription:
      "Saudi multi-store marketplace for local shops and brands with store listing, filtering, cross-store cart, and free-shipping progress.",
    overview:
      "El Dirah is a Saudi multi-store marketplace on Zid where store owners and local brands showcase their products, featuring store-type filtering, paginated directories, and cross-store cart handling.",
    individualContributions: [
      "Built the store listing.",
      "Implemented store-type filtering.",
      "Developed store cards and pagination.",
      "Worked on cross-store cart presentation.",
      "Implemented the free-shipping progress indicator.",
    ],
    engineeringHighlights: [
      "Multi-store listing and filtering",
      "Cross-store cart presentation",
      "Free-shipping progress",
    ],
    relatedCaseStudies: ["advanced-ui-engineering"],
    displayOrder: 80,
    gallerySections: [
      {
        kind: "long-page",
        title: "Full-page marketplace preview",
        description: "Scrollable desktop capture of the multi-store marketplace.",
        media: {
          src: "/projects/zid-themes/el-dirah/desktop.jpg",
          alt: "El Dirah full page",
          label: "El Dirah — full page",
          width: 1440,
          height: 4372,
        },
      },
      {
        kind: "secondary",
        title: "Mobile storefront capture",
        items: [
          { src: "/projects/zid-themes/el-dirah/mobile.jpg", alt: "El Dirah mobile", label: "Mobile storefront (Full)", width: 440, height: 3539 },
        ],
      },
    ],
  },
  {
    ...zidBase,
    id: "lights",
    slug: "lights",
    domain: "Lighting & Home",
    // Assets — save to public/projects/zid-themes/lights/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    liveUrl: "https://lightingaddress.com/",
    // previewUrl: "https://...",
    // coverImage: { src: "/projects/zid-themes/lights/cover.webp", alt: "Lights cover", width: 1440, height: 900 },
    fullPageImage: { src: "/projects/zid-themes/lights/desktop.jpg", alt: "Lights full page", width: 1440, height: 3600 },
    desktopImages: [{ src: "/projects/zid-themes/lights/desktop.jpg", alt: "Lights desktop", width: 1440, height: 900 }],
    // mobileImages: [{ src: "/projects/zid-themes/lights/mobile.webp", alt: "Lights mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/zid-themes/lights/feature-demo.mp4", title: "Lights demo" }],
    title: "Lights",
    shortDescription:
      "Lighting and home fixtures storefront with structured navigation, mobile menu, barcode search UI, and configurable news bar.",
    overview:
      "Lights is a lighting and home fixtures storefront on Zid focused on fast catalog navigation, featuring barcode search, configurable announcement bars, and upsell sections.",
    individualContributions: [
      "Built the header and mobile menu.",
      "Integrated the barcode search UI.",
      "Added a configurable news bar.",
      "Managed category visibility.",
      "Implemented upsell sections.",
      "Refined responsive behavior.",
    ],
    engineeringHighlights: [
      "Header and mobile menu",
      "Barcode search UI integration",
      "Configurable news bar",
      "Category visibility",
    ],
    relatedCaseStudies: ["advanced-ui-engineering"],
    displayOrder: 90,
  },
  {
    ...zidBase,
    id: "turath",
    slug: "turath",
    domain: "Perfumes & Fragrance",
    // Assets — save to public/projects/zid-themes/turath/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    // liveUrl: "https://...",
    // previewUrl: "https://...",
    // coverImage: { src: "/projects/zid-themes/turath/cover.webp", alt: "Turath cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/zid-themes/turath/home-full.webp", alt: "Turath full page", width: 1440, height: 3600 },
    desktopImages: [{ src: "/projects/zid-themes/turath/desktop.jpeg", alt: "Turath desktop", width: 1440, height: 900 }],
    mobileImages: [{ src: "/projects/zid-themes/turath/mobile.jpeg", alt: "Turath mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/zid-themes/turath/feature-demo.mp4", title: "Turath demo" }],
    title: "Turath",
    shortDescription:
      "Perfumes and fragrance storefront with bundle accordion, variant-aware stock, and loyalty redemption.",
    overview:
      "Turath is a perfumes and fragrance storefront on Zid supporting bundle accordions, variant-aware stock display, and loyalty point redemption inside the cart flow.",
    individualContributions: [
      "Built the bundle accordion.",
      "Implemented variant-aware stock display.",
      "Refactored product statistics.",
      "Fixed cart behavior.",
      "Implemented loyalty redemption and progress indicator.",
    ],
    engineeringHighlights: [
      "Variant-aware stock display",
      "Bundle accordion",
      "Loyalty redemption flow",
    ],
    relatedCaseStudies: ["dynamic-product-configuration", "advanced-ui-engineering"],
    displayOrder: 100,
  },
  {
    ...zidBase,
    id: "inin",
    slug: "inin",
    domain: "Sports",
    // Assets — save to public/projects/zid-themes/inin/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    liveUrl: "https://ininsport.com/",
    // previewUrl: "https://...",
    coverImage: { src: "/projects/zid-themes/inin/desktop.jpeg", alt: "inin storefront desktop", label: "inin — homepage", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/zid-themes/inin/home-full.webp", alt: "inin full page", width: 1440, height: 3600 },
    desktopImages: [
      { src: "/projects/zid-themes/inin/desktop.jpeg", alt: "inin desktop", label: "Desktop homepage", width: 1440, height: 900 },
      { src: "/projects/zid-themes/inin/cart.jpg", alt: "inin MiniCart", label: "MiniCart", width: 1440, height: 900 },
    ],
    mobileImages: [{ src: "/projects/zid-themes/inin/mobile.jpg", alt: "inin mobile", label: "Mobile homepage" }],
    gallerySections: [
      {
        kind: "feature",
        title: "MiniCart & cart experience",
        description: "Desktop and mobile MiniCart with automatic opening behavior.",
        items: [
          {
            media: { src: "/projects/zid-themes/inin/cart.jpg", alt: "inin MiniCart", label: "MiniCart", width: 1440, height: 900 },
            title: "Desktop & mobile MiniCart",
            description: "Implemented cart drawer with automatic opening on add-to-cart.",
          },
        ],
      },
    ],
    // videos: [{ src: "/projects/zid-themes/inin/feature-demo.mp4", title: "inin demo" }],
    title: "inin",
    shortDescription:
      "Sports storefront with configurable search, persistent history, and desktop/mobile MiniCart.",
    overview:
      "inin is a sports storefront on Zid designed for quick product discovery, pairing configurable search and persistent history with a responsive desktop and mobile MiniCart.",
    individualContributions: [
      "Implemented product suggestions.",
      "Added persistent search history.",
      "Built configurable search.",
      "Developed desktop and mobile MiniCart.",
      "Implemented automatic MiniCart opening.",
      "Added category variants.",
      "Contributed to Storybook.",
    ],
    engineeringHighlights: [
      "Product suggestions",
      "Persistent search history",
      "Desktop/mobile MiniCart",
      "Storybook contributions",
    ],
    relatedCaseStudies: ["advanced-ui-engineering"],
    displayOrder: 110,
  },
  {
    ...zidBase,
    id: "snoor",
    slug: "snoor",
    domain: "Pet Food & Supplies",
    // Assets — save to public/projects/zid-themes/snoor/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    // liveUrl: "https://...",
    previewUrl: "https://neoxero03.zidthemestore.com/en/",
    // coverImage: { src: "/projects/zid-themes/snoor/cover.webp", alt: "Snoor cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/zid-themes/snoor/home-full.webp", alt: "Snoor full page", width: 1440, height: 3600 },
    desktopImages: [{ src: "/projects/zid-themes/snoor/desktop.jpeg", alt: "Snoor desktop", width: 1440, height: 900 }],
    mobileImages: [{ src: "/projects/zid-themes/snoor/mobile.jpeg", alt: "Snoor mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/zid-themes/snoor/feature-demo.mp4", title: "Snoor demo" }],
    title: "Snoor",
    shortDescription:
      "Pet food and supplies storefront with configurable product cards, grids, services sections, and animation fixes.",
    overview:
      "Snoor is a pet food and supplies storefront on Zid featuring configurable product card variants, structured product grids, and highlight sections.",
    individualContributions: [
      "Built product card variants.",
      "Implemented the product grid.",
      "Built services/features sections.",
      "Fixed animated button and slider behavior.",
    ],
    engineeringHighlights: [
      "Product card variants",
      "Configurable product grid",
      "Services/features sections",
    ],
    relatedCaseStudies: ["advanced-ui-engineering"],
    displayOrder: 70,
  },
  {
    ...zidBase,
    id: "el-gaze3",
    slug: "el-gaze3",
    domain: "Pharmacy & Cosmetics",
    // Assets — save to public/projects/zid-themes/el-gaze3/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    liveUrl: "https://aljazeaonline.com/",
    // previewUrl: "https://...",
    // coverImage: { src: "/projects/zid-themes/el-gaze3/cover.webp", alt: "El Gaze3 cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/zid-themes/el-gaze3/home-full.webp", alt: "El Gaze3 full page", width: 1440, height: 3600 },
    desktopImages: [
      { src: "/projects/zid-themes/el-gaze3/desktop.jpeg", alt: "El Gaze3 desktop", label: "Desktop homepage", width: 1440, height: 900 },
      { src: "/projects/zid-themes/el-gaze3/product-page.jpeg", alt: "El Gaze3 product page", label: "Product page", width: 1440, height: 900 },
    ],
    mobileImages: [{ src: "/projects/zid-themes/el-gaze3/mobile.jpg", alt: "El Gaze3 mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/zid-themes/el-gaze3/feature-demo.mp4", title: "El Gaze3 demo" }],
    title: "El Gaze3",
    shortDescription:
      "Pharmacy and cosmetics storefront with external cart synchronization, payment integration, and variant fixes.",
    overview:
      "El Gaze3 is a pharmacy and cosmetics storefront on Zid integrating external cart synchronization, payment workflows, and reliable product variant handling.",
    individualContributions: [
      "Intercepted Fetch/XHR requests to detect external cart mutations.",
      "Refreshed Redux cart state after external changes.",
      "Worked on payment-related integration.",
      "Fixed product field and variant issues.",
      "Contributed to Twig-to-Jinja migration.",
    ],
    engineeringHighlights: [
      "Fetch/XHR cart mutation detection",
      "Redux cart state refresh",
      "Payment-related integration",
      "Variant fixes",
    ],
    relatedCaseStudies: [
      "external-cart-synchronization",
      "production-debugging",
    ],
    technologies: [...zidTechnologies, "Redux"],
    businessContext:
      "Some Zid storefronts include third-party scripts that mutate the cart outside the theme's own React state, causing the Redux cart to become stale and diverge from server state.",
    engineeringDecisions: [
      {
        title: "Fetch/XHR interception with singleton guards",
        decision:
          "Wrap Fetch and XHR to observe cart-related requests and refresh Redux cart state through a dispatch reference.",
        rationale:
          "External scripts are not owned by the theme, and interception had to avoid recursive or duplicate handling.",
        tradeoff:
          "Patching global Fetch/XHR is invasive and can affect unrelated requests; detection heuristics may miss unusual cart mutations.",
      },
    ],
    displayOrder: 30,
  },
  {
    ...zidBase,
    id: "levari",
    slug: "levari",
    domain: "Perfumes & Fragrance",
    // Assets — save to public/projects/zid-themes/levari/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    liveUrl: "https://livari-sa.com/",
    // previewUrl: "https://...",
    // coverImage: { src: "/projects/zid-themes/levari/cover.webp", alt: "Levari cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/zid-themes/levari/home-full.webp", alt: "Levari full page", width: 1440, height: 3600 },
    desktopImages: [{ src: "/projects/zid-themes/levari/desktop.jpeg", alt: "Levari desktop", width: 1440, height: 900 }],
    mobileImages: [{ src: "/projects/zid-themes/levari/mobile.jpg", alt: "Levari mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/zid-themes/levari/feature-demo.mp4", title: "Levari demo" }],
    title: "Levari",
    shortDescription:
      "Perfumes and fragrance storefront with price-based variant sorting, default selection, MiniCart, and reviews.",
    overview:
      "Levari is a perfumes and fragrance storefront on Zid tailored for multi-size bottles and variants, featuring price-based sorting, a responsive MiniCart, and customer reviews.",
    individualContributions: [
      "Implemented price-based variant sorting.",
      "Added default variant selection.",
      "Worked on the product detail page.",
      "Contributed to MiniCart.",
      "Worked on reviews and questions.",
    ],
    engineeringHighlights: [
      "Price-based variant sorting",
      "Default variant selection",
      "Product detail and MiniCart",
    ],
    relatedCaseStudies: ["dynamic-product-configuration"],
    displayOrder: 140,
  },
  {
    ...zidBase,
    id: "matcha",
    slug: "matcha",
    domain: "Food & Beverage",
    // Assets — save to public/projects/zid-themes/matcha/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    liveUrl: "https://omatcha.sa/",
    // previewUrl: "https://...",
    // coverImage: { src: "/projects/zid-themes/matcha/cover.webp", alt: "Matcha cover", width: 1440, height: 900 },
    fullPageImage: { src: "/projects/zid-themes/matcha/mobile.jpeg", alt: "Matcha full page", width: 1440, height: 3600 },
    desktopImages: [{ src: "/projects/zid-themes/matcha/desktop.jpeg", alt: "Matcha desktop", width: 1440, height: 900 }],
    mobileImages: [{ src: "/projects/zid-themes/matcha/mobile.jpeg", alt: "Matcha mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/zid-themes/matcha/feature-demo.mp4", title: "Matcha demo" }],
    title: "Matcha",
    shortDescription:
      "Matcha and specialty beverage storefront with lazy-loaded sections, media refinements, and iOS video fixes.",
    overview:
      "Matcha is a specialty matcha and food storefront on Zid pairing rich media storytelling with IntersectionObserver lazy rendering and smooth mobile playback.",
    individualContributions: [
      "Implemented IntersectionObserver section lazy rendering.",
      "Improved media behavior.",
      "Added review pagination.",
      "Fixed the iOS video modal.",
      "Fixed cart price behavior.",
    ],
    engineeringHighlights: [
      "IntersectionObserver lazy rendering",
      "Review pagination",
      "iOS video modal fixes",
    ],
    relatedCaseStudies: ["advanced-ui-engineering"],
    displayOrder: 150,
  },
  {
    ...zidBase,
    id: "elqarat",
    slug: "elqarat",
    domain: "Home & Lifestyle",
    // Assets — save to public/projects/zid-themes/elqarat/ (cover.webp, home-full.webp, desktop.webp, mobile.webp, feature-demo.mp4), then uncomment:
    // liveUrl: "https://...",
    // previewUrl: "https://...",
    // coverImage: { src: "/projects/zid-themes/elqarat/cover.webp", alt: "Elqarat cover", width: 1440, height: 900 },
    // fullPageImage: { src: "/projects/zid-themes/elqarat/home-full.webp", alt: "Elqarat full page", width: 1440, height: 3600 },
    desktopImages: [{ src: "/projects/zid-themes/elqarat/desktop.jpeg", alt: "Elqarat desktop", width: 1440, height: 900 }],
    mobileImages: [{ src: "/projects/zid-themes/elqarat/mobile.jpeg", alt: "Elqarat mobile", width: 390, height: 844 }],
    // videos: [{ src: "/projects/zid-themes/elqarat/feature-demo.mp4", title: "Elqarat demo" }],
    title: "Elqarat",
    shortDescription:
      "Clothing and fashion storefront with configurable product grid, banner sizing, and category layout options.",
    overview:
      "Elqarat is a clothing and fashion storefront on Zid built around flexible merchandising controls, including configurable product grids, banner sizing, and category layouts.",
    individualContributions: [
      "Implemented product grid options.",
      "Added banner sizing options.",
      "Built category layout options.",
      "Fixed localization issues.",
    ],
    engineeringHighlights: [
      "Configurable product grid",
      "Banner sizing options",
      "Category layout options",
      "Localization fixes",
    ],
    relatedCaseStudies: ["advanced-ui-engineering"],
    displayOrder: 160,
  },
  {
    ...zidBase,
    id: "zid-startup-kit-beauty",
    slug: "zid-startup-kit-beauty",
    domain:[ "Beauty",'fashion'],
    featured:true,
    featuredOrder:3,
    desktopImages: [
      { src: "/projects/shared-libraries/infinity-beauty/desktop.jpeg", alt: "Startup Kit Beauty desktop", label: "Desktop homepage", width: 1440, height: 900 },
      { src: "/projects/shared-libraries/infinity-beauty/product-page.jpeg", alt: "Startup Kit Beauty product page", label: "Product page", width: 1440, height: 900 },
      { src: "/projects/shared-libraries/infinity-beauty/bundle.jpeg", alt: "Startup Kit Beauty bundle", label: "Bundle product", width: 1440, height: 900 },
      { src: "/projects/shared-libraries/infinity-beauty/dynamic-bundle.jpeg", alt: "Startup Kit Beauty dynamic bundle", label: "Dynamic bundle", width: 1440, height: 900 },
      { src: "/projects/shared-libraries/infinity-beauty/cart.jpeg", alt: "Startup Kit Beauty cart", label: "Cart", width: 1440, height: 900 },
      { src: "/projects/shared-libraries/infinity-beauty/search.jpg", alt: "Startup Kit Beauty search", label: "Search", width: 1440, height: 900 },
    ],
    mobileImages: [
      { src: "/projects/shared-libraries/infinity-beauty/mobile.jpeg", alt: "Startup Kit Beauty mobile", width: 390, height: 844 },
    ],
    title: "Infinity — Beauty",
    previewUrl:"https://jtssiu.zid.store",
    shortDescription:
      "Zid Infinity theme tailored for beauty and skincare stores with clean product presentation and responsive sections.",
    overview:
      "Infinity — Beauty is a Zid storefront theme designed for beauty and cosmetics brands, offering a ready-to-launch, responsive shopping experience.",
    individualContributions: [
      "Contributed frontend implementation and theme customization for the beauty startup template.",
    ],
    engineeringHighlights: [
      "Beauty-focused storefront layout",
      "Responsive theme sections",
    ],
    relatedCaseStudies: [],
    displayOrder: 170,
  },
  {
    ...zidBase,
    id: "zid-startup-kit-electronics",
    slug: "zid-startup-kit-electronics",
    domain: "Electronics",
    desktopImages: [
      { src: "/projects/shared-libraries/infinity-electronics/desktop.jpeg", alt: "Startup Kit Electronics desktop", label: "Desktop homepage", width: 1440, height: 900 },
      { src: "/projects/shared-libraries/infinity-electronics/bundle-product.jpeg", alt: "Startup Kit Electronics bundle product", label: "Bundle product", width: 1440, height: 900 },
      { src: "/projects/shared-libraries/infinity-electronics/dynamic-bundle-product.jpeg", alt: "Startup Kit Electronics dynamic bundle", label: "Dynamic bundle", width: 1440, height: 900 },
      { src: "/projects/shared-libraries/infinity-electronics/voutcher-product.jpeg", alt: "Startup Kit Electronics voucher product", label: "Voucher product", width: 1440, height: 900 },
    ],
    mobileImages: [
      { src: "/projects/shared-libraries/infinity-electronics/mobile.jpg", alt: "Startup Kit Electronics mobile", width: 390, height: 844 },
    ],
    title: "Infinity — Electronics",
    previewUrl: "https://p8bg4g.zid.store",
    shortDescription:
      "Zid Infinity theme tailored for electronics stores with structured product grids and quick catalog browsing.",
    overview:
      "Infinity — Electronics is a Zid storefront theme built for electronics and gadget merchants, focused on clear product specs and fast category navigation.",
    individualContributions: [
      "Contributed frontend implementation and theme customization for the electronics startup template.",
    ],
    engineeringHighlights: [
      "Electronics-focused catalog layout",
      "Responsive theme sections",
    ],
    relatedCaseStudies: [],
    displayOrder: 180,
  },
]
