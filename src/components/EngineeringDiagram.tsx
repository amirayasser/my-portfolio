/**
 * Original pencil-style technical diagrams for engineering case studies.
 * Explanatory diagrams, not original proprietary diagrams; kept technically accurate.
 */
export default function EngineeringDiagram({ slug }: { slug: string }) {
  return (
    <figure className="engineering-diagram">
      <svg viewBox="0 0 640 300" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={`Explanatory diagram for ${slug}`}>
        {slug === "third-party-search-interception" ? <SearchInterceptionDiagram /> : null}
        {slug === "external-cart-synchronization" ? <ExternalCartDiagram /> : null}
        {slug === "shared-api-compatibility" ? <SharedApiDiagram /> : null}
        {slug === "dynamic-product-configuration" ? <DynamicConfigDiagram /> : null}
        {slug === "interactive-reels" ? <InteractiveReelsDiagram /> : null}
        {slug === "legacy-modernization" ? <LegacyModernizationDiagram /> : null}
        {slug === "production-debugging" ? <ProductionDebuggingDiagram /> : null}
        {slug === "client-ssr-ui-integration" ? <ClientSsrDiagram /> : null}
        {slug === "advanced-ui-engineering" ? <AdvancedUiDiagram /> : null}
      </svg>
      <figcaption>Explanatory sketch — not original proprietary architecture.</figcaption>
    </figure>
  )
}

function Box({ x, y, w, h, label, opacity = 1 }: { x: number; y: number; w: number; h: number; label: string; opacity?: number }) {
  return (
    <g opacity={opacity}>
      <rect x={x} y={y} width={w} height={h} rx="6" />
      <text x={x + w / 2} y={y + h / 2 + 4} fontSize="11" textAnchor="middle" stroke="none" fill="currentColor" opacity="0.75">
        {label}
      </text>
    </g>
  )
}

function Arrow({ x1, y1, x2, y2, dashed }: { x1: number; y1: number; x2: number; y2: number; dashed?: boolean }) {
  return (
    <g>
      <path d={`M${x1} ${y1} L${x2} ${y2}`} strokeDasharray={dashed ? "4 4" : undefined} />
      <path d={`M${x2 - 6} ${y2 - 5} L${x2} ${y2} L${x2 - 6} ${y2 + 5}`} />
    </g>
  )
}

function SearchInterceptionDiagram() {
  return (
    <>
      <Box x={20} y={110} w={110} h={60} label="Host storefront" />
      <Box x={175} y={110} w={110} h={60} label="Native search" />
      <Box x={330} y={40} w={130} h={56} label="Capture phase" />
      <Box x={330} y={190} w={130} h={56} label="Host handler" opacity={0.55} />
      <Box x={505} y={110} w={115} h={60} label="AI widget" />
      <Box x={505} y={30} w={115} h={46} label="Autocomplete" />
      <Box x={505} y={210} w={115} h={46} label="Results modal" />
      <Arrow x1={130} y1={140} x2={175} y2={140} />
      <Arrow x1={285} y1={140} x2={330} y2={68} />
      <Arrow x1={285} y1={140} x2={330} y2={218} dashed />
      <Arrow x1={460} y1={68} x2={505} y2={110} />
      <Arrow x1={460} y1={218} x2={505} y2={160} dashed />
      <Arrow x1={562} y1={76} x2={562} y2={110} />
      <Arrow x1={562} y1={170} x2={562} y2={210} />
      <text x={330} y={282} fontSize="10" fill="currentColor" stroke="none" opacity="0.6">debounced suggestions · capture-phase keyboard handling · Shadow DOM boundary</text>
    </>
  )
}

function ExternalCartDiagram() {
  return (
    <>
      <Box x={20} y={30} w={130} h={56} label="External scripts" />
      <Box x={20} y={190} w={130} h={56} label="Theme requests" opacity={0.55} />
      <Box x={220} y={110} w={130} h={60} label="Fetch / XHR patch" />
      <Box x={400} y={110} w={110} h={60} label="Cart match?" />
      <Box x={555} y={110} w={80} h={60} label="Refresh" />
      <Box x={400} y={30} w={110} h={46} label="Singleton guard" />
      <Box x={400} y={210} w={110} h={46} label="Dispatch ref" />
      <Arrow x1={150} y1={58} x2={220} y2={120} />
      <Arrow x1={150} y1={218} x2={220} y2={160} />
      <Arrow x1={350} y1={140} x2={400} y2={140} />
      <Arrow x1={510} y1={140} x2={555} y2={140} />
      <Arrow x1={455} y1={76} x2={455} y2={110} />
      <Arrow x1={455} y1={170} x2={455} y2={210} />
      {/* Redux state */}
      <Box x={555} y={30} w={80} h={46} label="Redux" />
      <Arrow x1={595} y1={110} x2={595} y2={76} />
      <Arrow x1={595} y1={256} x2={595} y2={170} dashed />
      <Box x={555} y={210} w={80} h={46} label="Cart view" opacity={0.55} />
      <Arrow x1={555} y1={233} x2={470} y2={233} dashed />
      <Arrow x1={555} y1={53} x2={470} y2={53} dashed />
    </>
  )
}

function SharedApiDiagram() {
  return (
    <>
      <Box x={20} y={30} w={150} h={56} label="Legacy storefront" />
      <Box x={20} y={200} w={150} h={56} label="Modern storefront" />
      <Box x={240} y={110} w={130} h={60} label="Adapter layer" />
      <Box x={240} y={30} w={130} h={46} label="Request adapt." />
      <Box x={240} y={210} w={130} h={46} label="Response norm." />
      <Box x={430} y={110} w={140} h={60} label="Shared consumer" />
      <Box x={430} y={30} w={140} h={46} label="Consistent shape" opacity={0.6} />
      <Arrow x1={170} y1={58} x2={240} y2={118} />
      <Arrow x1={170} y1={228} x2={240} y2={170} />
      <Arrow x1={240} y1={53} x2={240} y2={110} />
      <Arrow x1={240} y1={233} x2={240} y2={170} />
      <Arrow x1={370} y1={140} x2={430} y2={140} />
      <Arrow x1={500} y1={110} x2={500} y2={76} />
    </>
  )
}

function DynamicConfigDiagram() {
  return (
    <>
      <Box x={20} y={110} w={120} h={56} label="Configuration" />
      <Box x={200} y={30} w={120} h={50} label="Conditional fields" />
      <Box x={200} y={110} w={120} h={50} label="Required rules" />
      <Box x={200} y={190} w={120} h={50} label="Variant select" />
      <Box x={380} y={110} w={110} h={56} label="Product state" />
      <Box x={530} y={30} w={95} h={46} label="Price" />
      <Box x={530} y={110} w={95} h={46} label="Image" />
      <Box x={530} y={190} w={95} h={46} label="Stock" />
      <Arrow x1={140} y1={138} x2={200} y2={55} />
      <Arrow x1={140} y1={138} x2={200} y2={135} />
      <Arrow x1={140} y1={138} x2={200} y2={215} />
      <Arrow x1={320} y1={55} x2={380} y2={125} />
      <Arrow x1={320} y1={135} x2={380} y2={138} />
      <Arrow x1={320} y1={215} x2={380} y2={155} />
      <Arrow x1={490} y1={138} x2={530} y2={53} />
      <Arrow x1={490} y1={138} x2={530} y2={133} />
      <Arrow x1={490} y1={138} x2={530} y2={213} />
    </>
  )
}

function InteractiveReelsDiagram() {
  return (
    <>
      <Box x={20} y={110} w={120} h={56} label="Feed" />
      <Box x={200} y={110} w={130} h={56} label="Reels overlay" />
      <Box x={390} y={30} w={130} h={50} label="Scroll lock" />
      <Box x={390} y={110} w={130} h={50} label="Autoplay fix" />
      <Box x={390} y={190} w={130} h={50} label="IntersectionObserver" />
      <Box x={575} y={110} w={60} h={56} label="Reels" />
      <Arrow x1={140} y1={138} x2={200} y2={138} />
      <Arrow x1={330} y1={138} x2={390} y2={55} />
      <Arrow x1={330} y1={138} x2={390} y2={135} />
      <Arrow x1={330} y1={138} x2={390} y2={215} />
      <Arrow x1={520} y1={55} x2={575} y2={120} />
      <Arrow x1={520} y1={135} x2={575} y2={138} />
      <Arrow x1={520} y1={215} x2={575} y2={160} />
      {/* responsive frames */}
      <rect x={580} y={30} width={50} height={70} rx="4" opacity="0.5" />
      <rect x={588} y={40} width={34} height={50} rx="3" opacity="0.5" />
    </>
  )
}

function LegacyModernizationDiagram() {
  return (
    <>
      <Box x={20} y={110} w={110} h={56} label="Legacy Twig" />
      <Box x={185} y={110} w={110} h={56} label="Converter" />
      <Box x={350} y={110} w={110} h={56} label="Jinja output" />
      <Box x={515} y={110} w={110} h={56} label="Stabilized" />
      <Box x={185} y={30} w={110} h={46} label="Tech Lead strategy" opacity={0.6} />
      <Box x={350} y={30} w={110} h={46} label="Schema + i18n" />
      <Box x={350} y={210} w={110} h={46} label="Theme fixes" />
      <Arrow x1={130} y1={138} x2={185} y2={138} />
      <Arrow x1={295} y1={138} x2={350} y2={138} />
      <Arrow x1={460} y1={138} x2={515} y2={138} />
      <Arrow x1={240} y1={76} x2={240} y2={110} />
      <Arrow x1={405} y1={76} x2={405} y2={110} />
      <Arrow x1={405} y1={256} x2={405} y2={156} />
      <Arrow x1={570} y1={138} x2={570} y2={210} dashed />
      <path d="M515 233 L460 233 L460 160" strokeDasharray="4 4" />
      <text x={185} y={288} fontSize="10" fill="currentColor" stroke="none" opacity="0.6">Converter ownership stays with the Tech Lead; Amira executed migration + early difficult cases</text>
    </>
  )
}

function ProductionDebuggingDiagram() {
  return (
    <>
      <Box x={20} y={30} w={130} h={46} label="Variant SDK" />
      <Box x={20} y={110} w={130} h={46} label="Wishlist" />
      <Box x={20} y={190} w={130} h={46} label="Build output" />
      <Box x={230} y={30} w={150} h={46} label="Fetch/XHR intercept" />
      <Box x={230} y={110} w={150} h={46} label="Storage + CustomEvent" />
      <Box x={230} y={190} w={150} h={46} label="Minification check" />
      <Box x={450} y={110} w={100} h={56} label="Fix + test" />
      <Box x={575} y={110} w={60} h={56} label="Render" />
      {/* React Portals to merchant slots */}
      <Box x={450} y={30} w={100} h={46} label="React Portal" />
      <Box x={575} y={30} w={60} h={46} label="Slots" opacity={0.6} />
      <Arrow x1={150} y1={53} x2={230} y2={53} />
      <Arrow x1={150} y1={133} x2={230} y2={133} />
      <Arrow x1={150} y1={213} x2={230} y2={213} />
      <Arrow x1={380} y1={53} x2={450} y2={125} />
      <Arrow x1={380} y1={133} x2={450} y2={138} />
      <Arrow x1={380} y1={213} x2={450} y2={152} />
      <Arrow x1={550} y1={138} x2={575} y2={138} />
      <Arrow x1={500} y1={76} x2={500} y2={110} />
      <Arrow x1={530} y1={53} x2={575} y2={53} />
    </>
  )
}

function ClientSsrDiagram() {
  return (
    <>
      <Box x={20} y={110} w={110} h={56} label="Twig shell" />
      <Box x={185} y={30} w={140} h={50} label="Lazy client chunks" />
      <Box x={185} y={190} w={140} h={50} label="Client components" />
      <Box x={385} y={110} w={120} h={56} label="SSR (team)" />
      <Box x={385} y={30} w={120} h={46} label="Shared data" />
      <Box x={550} y={110} w={85} h={56} label="Render" />
      <Box x={385} y={210} w={120} h={46} label="CSS variables" />
      <Arrow x1={130} y1={138} x2={185} y2={55} />
      <Arrow x1={130} y1={138} x2={185} y2={215} />
      <Arrow x1={325} y1={55} x2={385} y2={125} />
      <Arrow x1={325} y1={215} x2={385} y2={155} />
      <Arrow x1={445} y1={76} x2={445} y2={110} />
      <Arrow x1={505} y1={138} x2={550} y2={138} />
      <Arrow x1={445} y1={170} x2={445} y2={210} />
      <Arrow x1={505} y1={233} x2={550} y2={160} />
    </>
  )
}

function AdvancedUiDiagram() {
  return (
    <>
      <Box x={20} y={110} w={120} h={56} label="Component" />
      <Box x={200} y={30} w={120} h={46} label="Variants" />
      <Box x={200} y={110} w={120} h={46} label="Animation" />
      <Box x={200} y={190} w={120} h={46} label="Responsive" />
      <Box x={380} y={110} w={120} h={56} label="Config props" />
      <Box x={555} y={30} w={80} h={46} label="Gallery" />
      <Box x={555} y={110} w={80} h={46} label="Nav" />
      <Box x={555} y={190} w={80} h={46} label="Overlay" />
      <Arrow x1={140} y1={138} x2={200} y2={53} />
      <Arrow x1={140} y1={138} x2={200} y2={133} />
      <Arrow x1={140} y1={138} x2={200} y2={213} />
      <Arrow x1={320} y1={53} x2={380} y2={125} />
      <Arrow x1={320} y1={133} x2={380} y2={138} />
      <Arrow x1={320} y1={213} x2={380} y2={155} />
      <Arrow x1={500} y1={138} x2={555} y2={53} />
      <Arrow x1={500} y1={138} x2={555} y2={133} />
      <Arrow x1={500} y1={138} x2={555} y2={213} />
    </>
  )
}
