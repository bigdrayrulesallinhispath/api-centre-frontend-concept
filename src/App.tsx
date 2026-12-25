import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ArrowUpRight, AudioLines, Blocks, Braces, Database, Fingerprint, Layers3, Menu, Network, Orbit, Plus, Search, ShieldCheck, X } from 'lucide-react'

type Product = { id: string; name: string; discipline: string; description: string; status: string; icon: typeof Orbit; accent: string; detail: string }
const products: Product[] = [
  { id: '01', name: 'Orbit', discipline: 'Platform infrastructure', description: 'A shared foundation for identity, sessions and connected application workflows.', status: 'Existing platform', icon: Orbit, accent: 'violet', detail: 'Orbit is an existing platform asset being evaluated as part of the wider API-CENTRE ecosystem. Its eventual role and integration boundaries require product and engineering validation.' },
  { id: '02', name: 'API Gateway', discipline: 'API management', description: 'A considered access layer for discovering, routing and governing API capabilities.', status: 'In development', icon: Network, accent: 'blue', detail: 'A proposed gateway experience for API discovery, routing, access policies and operational visibility. Scope and service boundaries remain subject to engineering validation.' },
  { id: '03', name: 'Memory Engine', discipline: 'AI & data', description: 'Structured context and continuity for applications that need to remember.', status: 'Concept', icon: Database, accent: 'lime', detail: 'A proposed service for structured context, retrieval and persistent application memory. This concept does not imply an implemented production service.' },
  { id: '04', name: 'Identity Core', discipline: 'Identity & security', description: 'Flexible identity and access foundations for independently usable products.', status: 'In development', icon: Fingerprint, accent: 'amber', detail: 'A proposed shared identity layer. Individual products may have different access requirements; a single mandatory sign-in flow is not assumed.' },
  { id: '05', name: 'Developer Console', discipline: 'Developer experience', description: 'A focused workspace for projects, credentials, usage and service operations.', status: 'Concept', icon: Braces, accent: 'coral', detail: 'A proposed developer workspace for managing projects and inspecting connected services. All dashboard data shown in this concept is illustrative.' },
  { id: '06', name: 'Connect', discipline: 'Integrations', description: 'Reliable connections between services, events and the systems around them.', status: 'Concept', icon: Blocks, accent: 'cyan', detail: 'A proposed integration layer for connecting products and external services through dependable event-driven workflows.' },
]
const disciplines = ['All systems', 'Infrastructure', 'API management', 'AI & data', 'Identity & security', 'Developer experience', 'Integrations']

const productProfiles: Record<string, { capabilities: string[]; relationship: string; role: string }> = {
  '01': { role: 'Shared platform foundation', capabilities: ['Session and application foundations', 'Reusable platform workflows', 'Integration boundaries for connected products'], relationship: 'Orbit is being assessed as a foundational platform asset. Its exact responsibilities should be defined alongside the gateway, identity and product-specific services.' },
  '02': { role: 'API access and control plane', capabilities: ['API discovery and service routing', 'Credential and access policy management', 'Operational visibility and usage controls'], relationship: 'The gateway may connect product interfaces to independently deployed services. Authentication, policy and metering should remain modular rather than becoming one mandatory global workflow.' },
  '03': { role: 'Context and data services', capabilities: ['Structured context storage', 'Retrieval and continuity workflows', 'Application-level memory controls'], relationship: 'Memory should be consumed only by products that need persistent context, with explicit data boundaries and product-level control.' },
  '04': { role: 'Identity and trust services', capabilities: ['Identity primitives and verification', 'Permission and access policy foundations', 'Session and account lifecycle support'], relationship: 'Identity can be shared where useful, while each product retains the freedom to choose its own access model and onboarding requirements.' },
  '05': { role: 'Developer operations workspace', capabilities: ['Project and environment management', 'Credential and usage visibility', 'Service diagnostics and operational workflows'], relationship: 'The console can act as a developer-facing control surface for supported services without implying that every product must be managed from one dashboard.' },
  '06': { role: 'Integration and event layer', capabilities: ['External service connections', 'Event and workflow orchestration', 'Integration health and delivery visibility'], relationship: 'Connect can bridge internal products and external systems through explicit contracts, observable events and resilient integration patterns.' },
}

function Mark() {
  return <span className="brand-mark" aria-hidden="true"><span /><span /><span /><span /></span>
}

function SignalField() {
  return <div className="signal-field" aria-hidden="true">
    <div className="signal-orbit orbit-one" /><div className="signal-orbit orbit-two" /><div className="signal-orbit orbit-three" />
    <div className="signal-core"><Mark /><span>AC / CORE</span></div>
    <i className="signal-point point-one" /><i className="signal-point point-two" /><i className="signal-point point-three" />
    <div className="signal-label label-one">IDENTITY <b>01</b></div><div className="signal-label label-two">ROUTING <b>02</b></div><div className="signal-label label-three">CONTEXT <b>03</b></div>
    <div className="signal-coordinate">FIG. 01 — CONNECTED SYSTEMS / NOT TO SCALE</div>
  </div>
}

function App() {
  const [activeFilter, setActiveFilter] = useState('All systems')
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState<Product | null>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const selectedProfile = selected ? productProfiles[selected.id] : null
  useEffect(() => {
    const handleShortcuts = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        searchRef.current?.focus()
      }
      if (event.key === 'Escape') {
        setSelected(null)
        setMenuOpen(false)
      }
    }
    window.addEventListener('keydown', handleShortcuts)
    return () => window.removeEventListener('keydown', handleShortcuts)
  }, [])
  const visibleProducts = useMemo(() => products.filter((item) => {
    const matchesFilter = activeFilter === 'All systems' || item.discipline.toLowerCase().includes(activeFilter.toLowerCase())
    const matchesQuery = (item.name + ' ' + item.description + ' ' + item.discipline).toLowerCase().includes(query.toLowerCase())
    return matchesFilter && matchesQuery
  }), [activeFilter, query])

  return <div className="site-shell">
    <div className="top-rule"><span>API-CENTRE GROUP</span><span>PRODUCT ECOSYSTEM / 2026</span><span>INDEPENDENT SYSTEMS. SHARED POSSIBILITY.</span></div>
    <header className="masthead">
      <a className="wordmark" href="#top" aria-label="API-CENTRE home"><Mark /><span>API—CENTRE</span></a>
      <nav className={menuOpen ? 'main-nav nav-visible' : 'main-nav'}>
        <a href="#systems" onClick={() => setMenuOpen(false)}>The systems <sup>06</sup></a>
        <a href="#principles" onClick={() => setMenuOpen(false)}>Our approach</a>
        <a href="#architecture" onClick={() => setMenuOpen(false)}>Architecture</a>
      </nav>
      <div className="masthead-right"><span className="availability"><i /> BUILDING THE FOUNDATION</span><a className="contact-link" href="#contact">Get in touch <ArrowUpRight size={14} /></a><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X /> : <Menu />}</button></div>
    </header>
    <main id="top">
      <section className="opening">
        <div className="opening-meta"><span><b>01</b> / A CONNECTED DEVELOPER ECOSYSTEM</span><span>BUILT FOR WHAT COMES NEXT <AudioLines size={14} /></span></div>
        <div className="opening-grid">
          <div className="opening-copy">
            <p className="overline"><span className="overline-dash" /> INFRASTRUCTURE FOR THE NEXT GENERATION OF BUILDERS</p>
            <h1>Make the<br /><em>parts</em> work<br />as <span>one.</span></h1>
            <p className="opening-description">A growing ecosystem of developer products, infrastructure and intelligent services. Each system has a clear purpose. Together, they make more possible.</p>
            <div className="opening-actions"><a className="action-primary" href="#systems">Explore the ecosystem <ArrowDownRight size={17} /></a><a className="action-text" href="#principles">What we believe <ArrowRight size={15} /></a></div>
            <div className="opening-index"><span>INDEPENDENT BY DESIGN</span><span className="index-line" /><span>CONNECTED WITH INTENT</span></div>
          </div>
          <SignalField />
        </div>
        <div className="opening-foot"><span>ONE VISION. ONE UNMISTAKABLE IDENTITY. WORLD-CLASS EXECUTION.</span><span>SCROLL TO EXPLORE <ArrowDownRight size={13} /></span></div>
      </section>

      <section className="manifesto" id="principles">
        <div className="manifesto-side"><span>02 / THE PRINCIPLE</span><span>DESIGN &amp; ENGINEERING</span></div>
        <div className="manifesto-main"><p className="manifesto-kicker">A PLATFORM SHOULD FEEL LIKE IT WAS MEANT TO EXIST.</p><h2>Not a collection<br />of products.<br /><em>A coherent system.</em></h2><div className="manifesto-bottom"><p>We believe great infrastructure is more than a set of endpoints. It is a connected experience—clear in its structure, deliberate in its details and open to the way developers actually work.</p><div className="manifesto-stamp"><Mark /><span>DESIGNED WITH INTENT<br />BUILT TO CONNECT</span></div></div></div>
      </section>

      <section className="systems-section" id="systems">
        <div className="section-head"><div><span className="section-number">03 / THE ECOSYSTEM</span><h2>Distinct systems.<br /><em>Shared direction.</em></h2></div><p>Explore the capabilities taking shape across API-CENTRE. Each has its own discipline, role and product journey.</p></div>
        <div className="system-tools"><div className="filter-list" aria-label="Filter systems">{disciplines.map((item) => <button key={item} className={activeFilter === item ? 'filter-active' : ''} onClick={() => setActiveFilter(item)}>{item}</button>)}</div><label className="system-search"><Search size={15} /><input ref={searchRef} value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a system" aria-label="Search systems" /><span>⌕</span></label></div>
        <div className="system-grid">
          <AnimatePresence mode="popLayout">{visibleProducts.map((item) => { const Icon = item.icon; return <motion.button layout key={item.id} className={'system-card product-card product-' + item.accent} onClick={() => setSelected(item)} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} transition={{ duration: .25 }}>
            <span className="card-top"><span>{item.id} / SYSTEM</span><span className="card-top-right">{item.discipline.toUpperCase()} <ArrowUpRight size={17} /></span></span><span className={"card-graphic product-art art-" + item.accent}><span className="art-orbit art-orbit-a" /><span className="art-orbit art-orbit-b" /><span className="art-grid" /><span className="art-signal" /><Icon size={31} strokeWidth={1.2} /></span><span className="card-copy"><span className="card-discipline">{item.discipline}</span><strong>{item.name}</strong><span className="card-description">{item.description}</span></span><span className="card-bottom"><span className="card-status"><i />{item.status}</span><span className="card-open">EXPLORE SYSTEM <Plus size={13} /></span></span>
          </motion.button> })}</AnimatePresence>
          {visibleProducts.length === 0 && <div className="no-results">No systems match that search. <button onClick={() => { setQuery(''); setActiveFilter('All systems') }}>Clear filters</button></div>}
        </div>
        <div className="systems-foot"><span>SHOWING {visibleProducts.length.toString().padStart(2, '0')} / 06 SYSTEMS</span><span>PRODUCT STATUS IS SUBJECT TO CHANGE AS THE ECOSYSTEM DEVELOPS</span></div>
      </section>

      <section className="architecture-section" id="architecture">
        <div className="architecture-heading"><span className="section-number">04 / HOW IT CONNECTS</span><h2>One foundation.<br /><em>Many ways forward.</em></h2><p>Products should remain useful on their own. Shared services create consistency where it adds value—not friction where it doesn't.</p></div>
        <div className="architecture-visual">
          <div className="architecture-caption"><span>ILLUSTRATIVE PLATFORM MODEL</span><span>FIG. 02 / LOGICAL VIEW</span></div>
          <div className="architecture-products"><span>PRODUCT EXPERIENCES</span><div><b>ORBIT</b><b>GATEWAY</b><b>MEMORY</b><b>IDENTITY</b><b>MORE</b></div></div>
          <div className="architecture-connectors"><i /><i /><i /><i /><i /></div>
          <div className="architecture-shared"><span>SHARED CAPABILITIES — WHEN REQUIRED</span><div><b><Fingerprint /> Identity &amp; access</b><b><ShieldCheck /> Policy &amp; permissions</b><b><Layers3 /> Usage &amp; operations</b></div></div>
          <div className="architecture-connectors base-connectors"><i /><i /><i /></div>
          <div className="architecture-core"><Mark /><div><span>THE COMMON FOUNDATION</span><strong>API—CENTRE CORE</strong></div><span className="core-aside">STANDARDS / SERVICES / TRUST</span></div>
          <div className="architecture-note">CONCEPTUAL ARCHITECTURE — FINAL BOUNDARIES REQUIRE PRODUCT &amp; ENGINEERING VALIDATION.</div>
        </div>
      </section>

      <section className="closing" id="contact"><div className="closing-orbit" aria-hidden="true" /><div className="closing-copy"><span className="section-number">05 / THE WORK AHEAD</span><h2>Build what<br />connects <em>next.</em></h2><p>One vision. One unmistakable identity. World-class execution.</p><a href="#systems">Explore the systems <ArrowUpRight size={16} /></a></div><div className="closing-aside"><Mark /><span>API-CENTRE GROUP</span><small>INDEPENDENT SYSTEMS.<br />ONE CONNECTED FOUNDATION.</small></div></section>
    </main>
    <footer className="footer"><a className="wordmark" href="#top"><Mark /><span>API—CENTRE</span></a><span>© 2026 API-CENTRE GROUP</span><span>ONE VISION / ONE IDENTITY / WORLD-CLASS EXECUTION</span><a href="#top">BACK TO TOP ↑</a></footer>
    <AnimatePresence>{selected && <motion.div className="detail-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}><motion.section className="detail-panel" role="dialog" aria-modal="true" aria-labelledby="detail-title" initial={{ x: 35, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 35, opacity: 0 }}><button className="detail-close" onClick={() => setSelected(null)} aria-label="Close system details"><X /></button><div className="dossier-head"><span className="section-number">{selected.id} / SYSTEM DOSSIER</span><span className="dossier-status"><i />{selected.status}</span></div><div className="dossier-layout"><div className={'dossier-art product-' + selected.accent}><div className="dossier-art-rings" /><div className="dossier-art-rings second" /><selected.icon size={54} strokeWidth={1.15} /><span>API—CENTRE / {selected.id}</span><small>FIG. {selected.id} — SYSTEM STUDY</small></div><div className="dossier-intro"><span className="card-discipline">{selected.discipline}</span><h2 id="detail-title">{selected.name}</h2><p>{selected.detail}</p><div className="dossier-role"><span>INTENDED ROLE</span><strong>{selectedProfile?.role}</strong></div></div></div><div className="dossier-content"><div className="dossier-block"><span>01 / CAPABILITY MAP</span><ul>{selectedProfile?.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul></div><div className="dossier-block"><span>02 / SYSTEM RELATIONSHIPS</span><p>{selectedProfile?.relationship}</p></div></div><span className="detail-disclaimer">PROTOTYPE DISCLOSURE — This is a proposed product profile, not a confirmation of live functionality, production readiness or committed roadmap scope.</span><button className="detail-return" onClick={() => setSelected(null)}>Return to ecosystem <ArrowRight size={15} /></button></motion.section></motion.div>}</AnimatePresence>
  </div>
}
export default App
