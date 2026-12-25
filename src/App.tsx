import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, Atom, Blocks,
  Box, Braces, Check, ChevronDown, Command, Cpu, Database, Fingerprint,
  Globe2, Layers3, Menu, Moon, Network, Search, ShieldCheck, Sparkles,
  Sun, Terminal, X, Zap,
} from 'lucide-react'

type Product = {
  name: string
  description: string
  category: string
  tag: string
  icon: typeof Box
  tone: string
  status: string
}

const products: Product[] = [
  { name: 'Orbit', description: 'A connected foundation for persistent sessions, identity and intelligent workflows.', category: 'Infrastructure', tag: 'Platform layer', icon: Atom, tone: 'violet', status: 'Available' },
  { name: 'API Gateway', description: 'A unified access layer for discovering, routing and managing API capabilities.', category: 'APIs', tag: 'API management', icon: Network, tone: 'blue', status: 'In development' },
  { name: 'Memory Engine', description: 'Give applications continuity with structured context and persistent memory.', category: 'AI & Data', tag: 'Intelligence', icon: Database, tone: 'cyan', status: 'Concept' },
  { name: 'Identity Core', description: 'A flexible identity layer for secure access across connected experiences.', category: 'Security', tag: 'Authentication', icon: Fingerprint, tone: 'green', status: 'In development' },
  { name: 'Developer Console', description: 'A focused workspace to inspect usage, manage projects and work with services.', category: 'Developer Tools', tag: 'Workspace', icon: Terminal, tone: 'orange', status: 'Concept' },
  { name: 'Connect', description: 'Bring services together through dependable integrations and event-driven flows.', category: 'Infrastructure', tag: 'Integrations', icon: Blocks, tone: 'pink', status: 'Concept' },
]

const categories = ['All products', 'APIs', 'AI & Data', 'Infrastructure', 'Developer Tools', 'Security']

function EcosystemVisual() {
  return (
    <div className="ecosystem-visual" aria-label="Abstract illustration of connected developer services">
      <div className="visual-orbit orbit-one" />
      <div className="visual-orbit orbit-two" />
      <div className="visual-orbit orbit-three" />
      <div className="visual-glow" />
      <div className="visual-core">
        <div className="core-mark"><Command size={31} strokeWidth={1.6} /></div>
        <span>API-CENTRE</span>
        <small>CONNECTED BY DESIGN</small>
      </div>
      <div className="node node-api"><Braces size={19} /><span>APIs</span></div>
      <div className="node node-data"><Database size={19} /><span>DATA</span></div>
      <div className="node node-dev"><Terminal size={19} /><span>TOOLS</span></div>
      <div className="node node-sec"><ShieldCheck size={19} /><span>IDENTITY</span></div>
      <div className="visual-coordinate">ECOSYSTEM / 001</div>
      <div className="visual-caption"><span className="pulse-dot" /> SYSTEMS IN SYNC</div>
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('api-centre-theme') as 'dark' | 'light') || 'dark')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const searchInput = useRef<HTMLInputElement>(null)
  const [activeCategory, setActiveCategory] = useState('All products')
  const [search, setSearch] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeMenu, setActiveMenu] = useState(false)

  useEffect(() => { localStorage.setItem('api-centre-theme', theme) }, [theme])

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
        window.setTimeout(() => searchInput.current?.focus(), 350)
      }
      if (event.key === 'Escape') { setSelectedProduct(null); setActiveMenu(false); setMobileOpen(false) }
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  const filteredProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'All products' || product.category === activeCategory
    const term = search.trim().toLowerCase()
    const matchesSearch = !term || [product.name, product.description, product.category, product.tag].join(' ').toLowerCase().includes(term)
    return matchesCategory && matchesSearch
  }), [activeCategory, search])

  const scrollToProducts = () => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
  const PreviewIcon = selectedProduct?.icon

  return (
    <div className="app-shell" data-theme={theme}>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#top" aria-label="API-CENTRE home">
          <span className="brand-symbol"><Command size={19} strokeWidth={2.3} /></span>
          <span className="brand-name">API<span>-</span>CENTRE</span>
        </a>
        <nav className={`desktop-nav ${mobileOpen ? 'nav-open' : ''}`}>
          <a className="nav-link active" href="#explore" onClick={() => setMobileOpen(false)}>Explore</a>
          <a className="nav-link" href="#products" onClick={() => setMobileOpen(false)}>Products</a>
          <div className="nav-dropdown-wrap">
            <button className="nav-link nav-dropdown" onClick={() => setActiveMenu(!activeMenu)}>Developers <ChevronDown size={14} /></button>
            {activeMenu && <div className="nav-dropdown-menu"><a href="#developers">Documentation <ArrowUpRight size={14} /></a><a href="#developers">API reference <ArrowUpRight size={14} /></a><a href="#developers">Resources <ArrowUpRight size={14} /></a></div>}
          </div>
          <a className="nav-link" href="#ecosystem" onClick={() => setMobileOpen(false)}>Ecosystem</a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <a className="signin-link" href="#developers">Sign in</a>
          <a className="button button-small button-primary header-cta" href="#products">Get started <ArrowUpRight size={15} /></a>
          <button className="mobile-menu-button" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section" id="explore">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> THE DEVELOPER ECOSYSTEM <span className="eyebrow-index">01 / 04</span></div>
            <h1>Build beyond<br /><span>boundaries.</span></h1>
            <p className="hero-description">A connected ecosystem of APIs, tools and services designed to help you move from idea to implementation — without the friction.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={scrollToProducts}>Explore the ecosystem <ArrowUpRight size={17} /></button>
              <a className="button button-quiet" href="#developers">For developers <ArrowRight size={16} /></a>
            </div>
            <div className="hero-footnote"><span className="status-indicator" /> ONE ECOSYSTEM. ROOM TO BUILD.</div>
          </div>
          <EcosystemVisual />
          <div className="hero-bottomline"><span>DISCOVER WHAT'S POSSIBLE</span><ArrowDownRight size={15} /><span className="hero-bottom-muted">SCROLL TO EXPLORE</span></div>
        </section>

        <section className="discovery-section section-wrap" id="products">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line" /> THE ECOSYSTEM</div><h2>Find your next<br /><span>building block.</span></h2></div>
            <p>Start with what you need. Connect more when you're ready. Every product has a purpose — and its own place in the ecosystem.</p>
          </div>
          <div className="discovery-toolbar">
            <div className="search-field"><Search size={18} /><input ref={searchInput} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search APIs, tools and services..." aria-label="Search products" /><kbd>⌘ K</kbd></div>
            <button className="filter-button" onClick={() => { setActiveCategory('All products'); setSearch('') }}>Reset filters <X size={14} /></button>
          </div>
          <div className="category-scroll-hint">SWIPE TO EXPLORE CATEGORIES <ArrowRight size={12} /></div>
          <div className="category-row" role="tablist" aria-label="Product categories">
            {categories.map((category) => <button key={category} role="tab" aria-selected={activeCategory === category} className={`category-chip ${activeCategory === category ? 'selected' : ''}`} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
          <div className="catalogue-disclaimer"><span className="demo-pill">CONCEPT DATA</span> Product names, descriptions and availability are illustrative placeholders, not live service listings.</div>
          <div className="product-grid">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product, index) => {
                const Icon = product.icon
                return <motion.article className="product-card" key={product.name} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 12 }} transition={{ duration: 0.24, delay: index * 0.025 }}>
                  <div className="product-card-top"><span className={`product-icon ${product.tone}`}><Icon size={20} strokeWidth={1.8} /></span><span className={`product-status ${product.status === 'Available' ? 'available' : ''}`}><i />{product.status}</span></div>
                  <div className="product-card-copy"><span className="product-tag">{product.tag}</span><h3>{product.name}</h3><p>{product.description}</p></div>
                  <div className="product-card-bottom"><span>{product.category}</span><button aria-label={`View ${product.name}`} className="card-arrow" onClick={() => setSelectedProduct(product)}><ArrowUpRight size={18} /></button></div>
                </motion.article>
              })}
            </AnimatePresence>
            {filteredProducts.length === 0 && <div className="empty-state"><Search size={22} /><h3>No matching products</h3><p>Try another keyword or choose a different category.</p><button onClick={() => { setSearch(''); setActiveCategory('All products') }}>Clear search</button></div>}
          </div>
          <div className="catalogue-link"><span>Showing {filteredProducts.length} of {products.length} ecosystem products</span><a href="#ecosystem">Explore the ecosystem <ArrowRight size={15} /></a></div>
        </section>

        <section className="developer-section" id="developers">
          <div className="developer-inner section-wrap">
            <div className="developer-copy"><div className="eyebrow"><span className="eyebrow-line" /> MADE FOR THE BUILDERS</div><h2>Less friction.<br /><span>More momentum.</span></h2><p>Everything around the API matters, too. Find the documentation, tools and infrastructure that help you build with confidence.</p><a className="button button-primary" href="#products">Explore developer tools <ArrowUpRight size={17} /></a></div>
            <div className="developer-panel">
              <div className="panel-topline"><span><span className="panel-dot" /> DEVELOPER WORKSPACE</span><span>PREVIEW / 001</span></div>
              <div className="code-window"><div className="code-window-head"><div className="window-lights"><i /><i /><i /></div><span>quickstart.ts</span><span className="copy-label"><Check size={12} /> READY</span></div><pre><code><span className="code-purple">import</span> {'{ centre }'} <span className="code-purple">from</span> <span className="code-green">'@api-centre/sdk'</span>{'\n\n'}<span className="code-muted">// Connect to your ecosystem</span>{'\n'}<span className="code-purple">const</span> client = centre({'{'}{'\n'}  project: <span className="code-green">'your-project'</span>,{'\n'}  environment: <span className="code-green">'production'</span>{'\n'}{'}'}){'\n\n'}<span className="code-purple">await</span> client.connect()</code></pre></div>
              <div className="developer-links"><a href="#products"><span className="dev-link-icon"><Braces size={17} /></span><span><strong>API reference</strong><small>Explore endpoints and capabilities</small></span><ArrowUpRight size={16} /></a><a href="#products"><span className="dev-link-icon"><Layers3 size={17} /></span><span><strong>Documentation</strong><small>Guides to get you moving</small></span><ArrowUpRight size={16} /></a><a href="#products"><span className="dev-link-icon"><Cpu size={17} /></span><span><strong>Developer resources</strong><small>Tools, patterns and support</small></span><ArrowUpRight size={16} /></a></div>
            </div>
          </div>
        </section>

        <section className="ecosystem-section section-wrap" id="ecosystem">
          <div className="ecosystem-banner">
            <div className="banner-orb banner-orb-one" /><div className="banner-orb banner-orb-two" />
            <div className="banner-content"><div className="eyebrow"><span className="eyebrow-line" /> BUILT TO WORK TOGETHER</div><h2>One ecosystem.<br /><span>Multiple possibilities.</span></h2><p>Start with one capability. Bring in more as your product grows. The ecosystem stays connected while every tool keeps its own identity.</p><a className="button button-primary" href="#products">Find your starting point <ArrowUpRight size={17} /></a></div>
            <div className="banner-diagram"><div className="diagram-ring ring-a" /><div className="diagram-ring ring-b" /><div className="diagram-center"><Command size={27} /></div><div className="diagram-node dn-a"><Braces /></div><div className="diagram-node dn-b"><Database /></div><div className="diagram-node dn-c"><Fingerprint /></div><div className="diagram-node dn-d"><Zap /></div></div>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {selectedProduct && PreviewIcon && <motion.div className="modal-backdrop" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) setSelectedProduct(null) }}>
          <motion.section className="product-modal" role="dialog" aria-modal="true" aria-labelledby="product-modal-title" initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }}>
            <button className="modal-close" aria-label="Close product preview" onClick={() => setSelectedProduct(null)}><X size={19} /></button>
            <div className="eyebrow"><span className="eyebrow-line" /> PRODUCT PREVIEW / CONCEPT</div>
            <div className="modal-product-icon"><PreviewIcon size={25} /></div>
            <span className="product-tag">{selectedProduct.tag}</span>
            <h2 id="product-modal-title">{selectedProduct.name}</h2>
            <p>{selectedProduct.description}</p>
            <div className="modal-meta"><span>Category</span><strong>{selectedProduct.category}</strong><span>Concept status</span><strong>{selectedProduct.status}</strong></div>
            <div className="modal-note">This is a design concept preview. Product functionality, availability and documentation will be confirmed by the API-CENTRE team.</div>
            <button className="button button-primary modal-action" onClick={() => setSelectedProduct(null)}>Back to ecosystem <ArrowRight size={16} /></button>
          </motion.section>
        </motion.div>}
      </AnimatePresence>

      <footer className="site-footer section-wrap">
        <div className="footer-main"><a className="brand" href="#top"><span className="brand-symbol"><Command size={19} /></span><span className="brand-name">API<span>-</span>CENTRE</span></a><p>A connected foundation for what<br />you want to build next.</p><div className="footer-social"><a href="#top" aria-label="Website"><Globe2 size={17} /></a><a href="#top" aria-label="Developer resources"><Terminal size={17} /></a></div></div>
        <div className="footer-column"><strong>Explore</strong><a href="#products">All products</a><a href="#products">Categories</a><a href="#ecosystem">Ecosystem</a></div>
        <div className="footer-column"><strong>Developers</strong><a href="#developers">Documentation</a><a href="#developers">API reference</a><a href="#developers">Resources</a></div>
        <div className="footer-column"><strong>Company</strong><a href="#top">About API-CENTRE</a><a href="#top">Contact</a><a href="#top">Privacy & terms</a></div>
        <div className="footer-bottom"><span>© 2026 API-CENTRE. All rights reserved.</span><span>BUILT FOR WHAT'S NEXT <Sparkles size={13} /></span></div>
      </footer>
    </div>
  )
}

export default App