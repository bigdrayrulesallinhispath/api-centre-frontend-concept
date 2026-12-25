import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Atom, Blocks, Box, Braces, Check, ChevronDown, Command, Database, Fingerprint, Globe2, Layers3, Menu, Moon, Network, Search, ShieldCheck, Sun, Terminal, X, Zap } from 'lucide-react'

type Product = { name: string; description: string; category: string; tag: string; icon: typeof Box; status: string; code: string; number: string }
const products: Product[] = [
  { name: 'Orbit', description: 'A connected foundation for persistent sessions, identity and intelligent workflows.', category: 'Infrastructure', tag: 'Platform layer', icon: Atom, status: 'Available', code: 'ORB', number: '01' },
  { name: 'API Gateway', description: 'A unified access layer for discovering, routing and managing API capabilities.', category: 'APIs', tag: 'API management', icon: Network, status: 'In development', code: 'GATE', number: '02' },
  { name: 'Memory Engine', description: 'Give applications continuity with structured context and persistent memory.', category: 'AI & Data', tag: 'Intelligence', icon: Database, status: 'Concept', code: 'MEM', number: '03' },
  { name: 'Identity Core', description: 'A flexible identity layer for secure access across connected experiences.', category: 'Security', tag: 'Authentication', icon: Fingerprint, status: 'In development', code: 'ID', number: '04' },
  { name: 'Developer Console', description: 'A focused workspace to inspect usage, manage projects and work with services.', category: 'Developer Tools', tag: 'Workspace', icon: Terminal, status: 'Concept', code: 'DEV', number: '05' },
  { name: 'Connect', description: 'Bring services together through dependable integrations and event-driven flows.', category: 'Infrastructure', tag: 'Integrations', icon: Blocks, status: 'Concept', code: 'CON', number: '06' },
]
const categories = ['All products', 'APIs', 'AI & Data', 'Infrastructure', 'Developer Tools', 'Security']

function SystemMap() {
  return <div className="system-map" aria-label="API-CENTRE system map showing connected services">
    <div className="map-topline"><span>FIG. 01 / PLATFORM TOPOLOGY</span><span>LIVE CONCEPT MODEL <i /></span></div><div className="map-grid" />
    <svg className="map-wires" viewBox="0 0 620 470" fill="none" aria-hidden="true"><path d="M310 234 L142 105 M310 234 L480 105 M310 234 L105 350 M310 234 L510 350 M310 234 L310 55" /><path d="M142 105 L310 55 L480 105 M105 350 L310 410 L510 350" className="wire-secondary" /><circle cx="310" cy="234" r="4" /><circle cx="142" cy="105" r="3" /><circle cx="480" cy="105" r="3" /><circle cx="105" cy="350" r="3" /><circle cx="510" cy="350" r="3" /><circle cx="310" cy="55" r="3" /></svg>
    <div className="map-core"><div className="core-emblem"><Command size={27} strokeWidth={1.5} /></div><strong>API-CENTRE</strong><span>CORE PLATFORM</span><small><i /> SYSTEM COORDINATOR</small></div>
    <div className="map-node node-top"><span className="node-index">01</span><Atom /><strong>ORBIT</strong><small>INFRASTRUCTURE</small></div>
    <div className="map-node node-left"><span className="node-index">02</span><Braces /><strong>API GATEWAY</strong><small>API MANAGEMENT</small></div>
    <div className="map-node node-right"><span className="node-index">03</span><Database /><strong>MEMORY ENGINE</strong><small>AI &amp; DATA</small></div>
    <div className="map-node node-bottom-left"><span className="node-index">04</span><Fingerprint /><strong>IDENTITY</strong><small>SECURITY LAYER</small></div>
    <div className="map-node node-bottom-right"><span className="node-index">05</span><Terminal /><strong>DEV CONSOLE</strong><small>BUILDER TOOLS</small></div>
    <div className="map-coordinate coordinate-a">N 04° / 01</div><div className="map-coordinate coordinate-b">ROUTING LAYER — 0.4ms*</div>
    <div className="map-legend"><span><i className="legend-active" /> CORE</span><span><i /> CONNECTED SERVICE</span><span><i className="legend-line" /> DATA RELATION</span></div>
  </div>
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('api-centre-theme') as 'dark' | 'light') || 'dark')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [activeCategory, setActiveCategory] = useState('All products')
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(false)
  const searchInput = useRef<HTMLInputElement>(null)
  useEffect(() => { localStorage.setItem('api-centre-theme', theme) }, [theme])
  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' }); window.setTimeout(() => searchInput.current?.focus(), 350) }
      if (event.key === 'Escape') { setSelectedProduct(null); setActiveMenu(false); setMobileOpen(false) }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])
  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'All products' || product.category === activeCategory
    const term = search.trim().toLowerCase()
    return matchesCategory && (!term || [product.name, product.description, product.category, product.tag].join(' ').toLowerCase().includes(term))
  }), [activeCategory, search])
  const PreviewIcon = selectedProduct?.icon
  const scrollToProducts = () => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })

  return <div className="app-shell" data-theme={theme}>
    <div className="ambient-field" />
    <header className="site-header">
      <a className="brand" href="#top" aria-label="API-CENTRE home"><span className="brand-symbol"><Command size={18} /></span><span className="brand-name">API<span>/</span>CENTRE</span></a>
      <nav className={'desktop-nav ' + (mobileOpen ? 'nav-open' : '')}>
        <a className="nav-link active" href="#explore" onClick={() => setMobileOpen(false)}>Overview</a><a className="nav-link" href="#products" onClick={() => setMobileOpen(false)}>Products</a>
        <div className="nav-dropdown-wrap"><button className="nav-link nav-dropdown" onClick={() => setActiveMenu(!activeMenu)}>Developers <ChevronDown size={13} /></button>{activeMenu && <div className="nav-dropdown-menu"><a href="#developers">Documentation <ArrowUpRight size={13} /></a><a href="#developers">API reference <ArrowUpRight size={13} /></a><a href="#developers">Resources <ArrowUpRight size={13} /></a></div>}</div>
        <a className="nav-link" href="#ecosystem" onClick={() => setMobileOpen(false)}>Architecture</a>
      </nav>
      <div className="header-actions"><span className="header-version">PLATFORM / 2026</span><button className="theme-toggle" aria-label={'Switch to ' + (theme === 'dark' ? 'light' : 'dark') + ' mode'} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>{theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}</button><a className="signin-link" href="#developers">Sign in <ArrowUpRight size={12} /></a><a className="header-cta" href="#products">Explore platform <ArrowUpRight size={14} /></a><button className="mobile-menu-button" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button></div>
    </header>
    <main id="top">
      <section className="hero-section" id="explore">
        <div className="hero-index"><span>INDEPENDENT SYSTEMS.</span><span>ONE CONNECTED FOUNDATION.</span></div>
        <div className="hero-layout">
          <div className="hero-copy"><div className="eyebrow"><i /> THE DEVELOPER INFRASTRUCTURE COMPANY <span>01 — 04</span></div><h1>Build on<br /><em>connected</em><br />possibility<span className="title-period">.</span></h1><p className="hero-description">A considered ecosystem of APIs, infrastructure and developer tools. Independent capabilities, connected by a foundation built to make complex things work together.</p><div className="hero-actions"><button className="button button-primary" onClick={scrollToProducts}>Explore the platform <ArrowUpRight size={16} /></button><a className="button button-secondary" href="#developers">Meet the developer layer <ArrowRight size={15} /></a></div><div className="hero-proof"><span className="proof-mark"><Check size={12} /></span><span>DISCOVER FIRST. CONNECT WHEN YOU NEED.</span></div></div>
          <SystemMap />
        </div>
        <div className="hero-bottomline"><span>ENGINEERED FOR INTEROPERABILITY</span><span className="scroll-prompt">SCROLL TO EXPLORE <ArrowDown size={13} /></span><span className="hero-coord">AC / 001 — ECOSYSTEM OVERVIEW</span></div>
      </section>
      <section className="principles-strip" aria-label="Platform principles"><div><span>01</span><strong>MODULAR BY DESIGN</strong><small>Use only what you need.</small></div><div><span>02</span><strong>CONNECTED BY DEFAULT</strong><small>Systems work better together.</small></div><div><span>03</span><strong>BUILT FOR DEVELOPERS</strong><small>Clarity at every layer.</small></div><div className="strip-aside">A PLATFORM<br />WITHOUT THE FRICTION.</div></section>
      <section className="discovery-section section-wrap" id="products">
        <div className="section-kicker"><span>02 / THE PRODUCT INDEX</span><span>CAPABILITIES &amp; SYSTEMS</span></div>
        <div className="section-heading"><div><div className="eyebrow"><i /> EXPLORE THE ECOSYSTEM</div><h2>Tools with a<br /><em>clear purpose.</em></h2></div><p>Every product solves a distinct part of the development journey. Start with one capability, then connect more as your needs evolve.</p></div>
        <div className="catalogue-toolbar"><div className="catalogue-count"><strong>06</strong><span>CONCEPT PRODUCTS<br />IN THE INDEX</span></div><div className="search-field"><Search size={16} /><input ref={searchInput} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Find a capability or product..." aria-label="Search products" /><kbd>⌘ K</kbd></div><button className="reset-button" onClick={() => { setActiveCategory('All products'); setSearch('') }}>RESET <X size={13} /></button></div>
        <div className="category-row" role="tablist" aria-label="Product categories">{categories.map((category) => <button key={category} role="tab" aria-selected={activeCategory === category} className={'category-chip ' + (activeCategory === category ? 'selected' : '')} onClick={() => setActiveCategory(category)}>{category}</button>)}</div>
        <div className="catalogue-disclaimer"><span className="demo-pill">CONCEPT DATA</span> Product names, descriptions and availability are illustrative placeholders, not live service listings.</div>
        <div className="product-list"><div className="product-list-head"><span>REF.</span><span>PRODUCT / CAPABILITY</span><span>DOMAIN</span><span>STATUS</span><span /></div>
          <AnimatePresence mode="popLayout">{filteredProducts.map((product) => { const Icon = product.icon; return <motion.article className="product-row" key={product.name} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }}><span className="product-number">{product.number}</span><div className="product-identity"><span className="product-icon"><Icon size={19} strokeWidth={1.6} /></span><div><span className="product-tag">{product.tag}</span><h3>{product.name}</h3><p>{product.description}</p></div></div><span className="product-domain">{product.category}</span><span className={'product-status ' + (product.status === 'Available' ? 'available' : '')}><i />{product.status}</span><button aria-label={'View ' + product.name} className="row-arrow" onClick={() => setSelectedProduct(product)}><ArrowUpRight size={17} /></button></motion.article> })}</AnimatePresence>
          {filteredProducts.length === 0 && <div className="empty-state"><Search size={21} /><h3>No matching products</h3><p>Try another keyword or choose a different category.</p><button onClick={() => { setSearch(''); setActiveCategory('All products') }}>Clear search</button></div>}
        </div>
        <div className="catalogue-foot"><span>SHOWING {filteredProducts.length.toString().padStart(2, '0')} OF 06 INDEXED CAPABILITIES</span><a href="#ecosystem">UNDERSTAND THE ARCHITECTURE <ArrowRight size={13} /></a></div>
      </section>
      <section className="developer-section" id="developers"><div className="developer-inner section-wrap">
        <div className="developer-copy"><div className="section-kicker"><span>03 / THE BUILDER LAYER</span><span>DEVELOPER EXPERIENCE</span></div><div className="eyebrow"><i /> DESIGNED AROUND YOUR WORKFLOW</div><h2>From first call<br />to <em>full control.</em></h2><p>Good infrastructure should feel straightforward. Find the references, tools and operational visibility you need—without losing sight of the system underneath.</p><a className="text-link" href="#products">Explore developer capabilities <ArrowUpRight size={15} /></a><div className="developer-metrics"><div><strong>01</strong><span>DISCOVER</span></div><div><strong>02</strong><span>INTEGRATE</span></div><div><strong>03</strong><span>OPERATE</span></div></div></div>
        <div className="developer-console"><div className="console-header"><div><span className="console-led" /><strong>API-CENTRE / DEVELOPER CONSOLE</strong></div><span>PREVIEW ENVIRONMENT <b>●</b></span></div><div className="console-body"><aside className="console-sidebar"><span>WORKSPACE</span><div className="console-side-active"><Layers3 size={14} /> Overview</div><div><Braces size={14} /> API reference</div><div><Database size={14} /> Data explorer</div><div><ShieldCheck size={14} /> Access control</div><div className="console-side-bottom">PROJECT SETTINGS</div></aside><div className="console-main"><div className="console-greeting"><span>WORKSPACE / OVERVIEW</span><span>PROJECT: AC-STARTER</span></div><h3>Good work starts<br />with a clear view.</h3><div className="console-stats"><div><span>API REQUESTS</span><strong>— — —</strong><small>AWAITING CONNECTION</small></div><div><span>ACTIVE SERVICES</span><strong>00</strong><small>NO SERVICES LINKED</small></div></div><div className="console-chart"><div className="chart-label"><span>REQUEST ACTIVITY</span><span>LAST 24 HOURS</span></div><div className="chart-grid"><i /><i /><i /><i /><div className="chart-empty">CONNECT A SERVICE TO VIEW ACTIVITY</div></div></div></div></div><div className="console-footer"><span><i /> DEMONSTRATION INTERFACE</span><span>DATA IS NOT LIVE <ArrowUpRight size={12} /></span></div></div>
      </div></section>
      <section className="architecture-section section-wrap" id="ecosystem"><div className="section-kicker"><span>04 / SYSTEM ARCHITECTURE</span><span>ONE FOUNDATION. DISTINCT PRODUCTS.</span></div><div className="architecture-layout"><div className="architecture-copy"><div className="eyebrow"><i /> A CONNECTED MODEL</div><h2>Independent<br />by nature.<br /><em>Stronger together.</em></h2><p>API-CENTRE brings complementary capabilities into one ecosystem. Products can serve distinct needs while shared platform services create consistency where it matters.</p><a className="text-link" href="#products">Browse platform capabilities <ArrowRight size={14} /></a></div><div className="architecture-stack"><div className="stack-layer stack-top"><span>PRODUCT EXPERIENCES</span><div><b>ORBIT</b><b>GATEWAY</b><b>MEMORY</b><b>IDENTITY</b></div></div><div className="stack-connector"><i /><i /><i /><i /></div><div className="stack-layer stack-middle"><span>SHARED PLATFORM SERVICES</span><div><b>IDENTITY &amp; ACCESS</b><b>USAGE &amp; BILLING</b><b>ROUTING &amp; POLICY</b></div></div><div className="stack-connector"><i /><i /><i /></div><div className="stack-layer stack-base"><span>FOUNDATION</span><strong><Command size={18} /> API-CENTRE CORE</strong><small>COMMON STANDARDS / CONNECTED INFRASTRUCTURE</small></div><div className="stack-caption">ILLUSTRATIVE ARCHITECTURE — SUBJECT TO PRODUCT &amp; ENGINEERING VALIDATION</div></div></div></section>
      <section className="closing-section"><div className="closing-inner"><span className="eyebrow"><i /> YOUR NEXT BUILD STARTS HERE</span><h2>Make the complex<br /><em>work together.</em></h2><p>Explore the platform. Find the capability that moves your work forward.</p><button className="button button-light" onClick={scrollToProducts}>Explore API-CENTRE <ArrowUpRight size={16} /></button><div className="closing-coordinate">API-CENTRE / BUILT FOR DEVELOPERS / 2026</div></div><div className="closing-lines" /></section>
    </main>
    <AnimatePresence>{selectedProduct && PreviewIcon && <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null) }}><motion.section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }}><button className="modal-close" aria-label="Close product preview" onClick={() => setSelectedProduct(null)}><X size={18} /></button><div className="eyebrow"><i /> PRODUCT PREVIEW / CONCEPT</div><div className="modal-product-icon"><PreviewIcon size={24} /></div><span className="product-tag">{selectedProduct.tag} / {selectedProduct.code}</span><h2 id="product-modal-title">{selectedProduct.name}</h2><p>{selectedProduct.description}</p><div className="modal-meta"><span>Category</span><strong>{selectedProduct.category}</strong><span>Concept status</span><strong>{selectedProduct.status}</strong><span>Reference</span><strong>AC-{selectedProduct.number}</strong></div><div className="modal-note">This is a design concept preview. Product functionality, availability and documentation will be confirmed by the API-CENTRE team.</div><button className="button button-primary modal-action" onClick={() => setSelectedProduct(null)}>Back to product index <ArrowRight size={15} /></button></motion.section></motion.div>}</AnimatePresence>
    <footer className="site-footer section-wrap"><div className="footer-main"><a className="brand" href="#top"><span className="brand-symbol"><Command size={17} /></span><span className="brand-name">API<span>/</span>CENTRE</span></a><p>Infrastructure for ideas<br />that need to work together.</p><div className="footer-social"><a href="#top" aria-label="Website"><Globe2 size={16} /></a><a href="#developers" aria-label="Developer resources"><Terminal size={16} /></a></div></div><div className="footer-column"><strong>PLATFORM</strong><a href="#products">Product index</a><a href="#ecosystem">Architecture</a><a href="#explore">Overview</a></div><div className="footer-column"><strong>DEVELOPERS</strong><a href="#developers">Documentation</a><a href="#developers">API reference</a><a href="#developers">Resources</a></div><div className="footer-column"><strong>API-CENTRE</strong><a href="#top">About</a><a href="#top">Contact</a><a href="#top">Privacy &amp; terms</a></div><div className="footer-bottom"><span>© 2026 API-CENTRE. ALL RIGHTS RESERVED.</span><span>DESIGNED FOR INTEROPERABILITY <Zap size={12} /></span></div></footer>
  </div>
}
export default App
