import { useState, useEffect } from 'react'
import './App.css'
import profilePic from './assets/Me.png'
import mrsBakersImg from './assets/projects/mrs-bakers.jpg'
import itbytesImg from './assets/projects/itbytes.png'
import vawcareImg from './assets/projects/vawcare.png'
import tripleJImg from './assets/projects/triple-j.svg'
import {
  LinkedinOutlined,
  GithubOutlined,
  InstagramOutlined,
  MailOutlined,
  CloseOutlined,
  ArrowRightOutlined,
  CheckOutlined,
  CopyOutlined,
  GlobalOutlined,
} from '@ant-design/icons'

/* ─── Static Data ─── */
const NAV_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

const FEATURED_PROJECT = {
  id: 'mrs-bakers',
  title: 'Mrs. Bakers',
  category: 'Web App',
  role: 'Full-Stack Developer',
  year: '2026',
  metric: 'Full Online Ordering & Inventory Admin Engine',
  summary:
    'A full-featured restaurant web application built for Mrs. Bakers Restaurant and Pastry Shop. Features real-time menu management, customer ordering, automated reservations, and an administrative inventory control dashboard.',
  longDescription:
    'A comprehensive commercial restaurant platform engineered with React, Node.js, Express, and MongoDB. Solved order fragmentation by centralizing patron orders and automated table reservations into an administrative dashboard equipped with real-time inventory tracking, decreasing order handling overhead and eliminating double-booking incidents.',
  tags: ['React', 'Node.js', 'Express', 'MongoDB', 'REST API'],
  link: 'https://github.com/KKAnanayo/SofEng-Final-Project',
  github: 'https://github.com/KKAnanayo/SofEng-Final-Project',
  image: mrsBakersImg,
}

const SECONDARY_PROJECTS = [
  {
    id: 'itbytes',
    title: 'ITBYTES',
    category: 'E-Commerce',
    role: 'Full-Stack Developer',
    year: '2026',
    metric: 'Production E-Commerce with Dynamic Catalog & Cart',
    summary:
      'Commercial e-commerce platform for ITBytes enterprise computers, hardware, and commercial CCTV surveillance systems.',
    longDescription:
      'A full-featured e-commerce solution engineered for commercial computing and surveillance systems. Includes categorized hardware catalog filtering, authenticated user cart and checkout flows, and structured administrative inventory management.',
    tags: ['PHP', 'MySQL', 'JavaScript', 'HTML5/CSS3'],
    link: 'https://itbytes.dreos.qzz.io/',
    github: null,
    image: itbytesImg,
  },
  {
    id: 'vawcare',
    title: 'VAWCARE',
    category: 'PWA',
    role: 'Frontend / PWA Engineer',
    year: '2026',
    metric: 'Offline-First Emergency Reporting & Case Tracking',
    summary:
      'Progressive Web Application empowering community barangay-level VAWC incident prevention, documentation, and response.',
    longDescription:
      'A high-reliability Progressive Web Application (PWA) designed to support local barangay-level efforts in preventing, documenting, and responding to Violence Against Women and Children (VAWC) cases. Built with service-worker offline caching, encrypted incident reporting, and directory access.',
    tags: ['React', 'Firebase', 'PWA', 'Vite', 'Service Worker'],
    link: 'https://vawcare-app.vercel.app/',
    github: null,
    image: vawcareImg,
  },
]

const FREELANCE_PROJECT = {
  id: 'triple-j',
  title: 'Triple J Mini Mart',
  category: 'Freelance / SaaS',
  role: 'Freelance Full-Stack Engineer',
  year: '2026',
  metric: 'Multi-Branch Real-Time POS & Automated Inventory Sync',
  summary:
    'A commercial cloud-synchronized Point of Sale (POS) and inventory control platform engineered for a multi-branch retail mart network.',
  longDescription:
    'Engineered as a confidential freelance client solution for a multi-branch retail mart network. Implements a dual-station operational architecture: a high-throughput Cashier Counter POS featuring rapid barcode scanning (USB, Bluetooth, and camera-based), instant high-contrast thermal receipt generation, and flexible multi-payment methods (Cash with ₱ banknotes, GCash, Maya, Card), paired with an administrative Inventory Control Portal with PIN authorization for cross-branch sales monitoring, centralized pricing adjustments, inter-branch stock transfers, and shelf-tag barcode registration backed by a resilient cloud database with local fallback.',
  tags: ['JavaScript (ES6+)', 'Node.js', 'REST API', 'Vercel', 'Cloud Database', 'POS System'],
  link: 'https://inventory-djbs3uvs1-kevins-projects-2391977e.vercel.app/',
  github: null,
  image: tripleJImg,
}

const EXPERIENCE = [
  {
    period: '06.2026 – 09.2026',
    role: 'COS IT Staff',
    company: "Saint Mary's University",
    location: 'Bayombong, Nueva Vizcaya, PH',
    description:
      "Administered institutional Google Workspace accounts (domain user provisioning, corporate email administration, and SSO access), Odoo ERP administration, and operated digital student credential encoding systems with tier-1 & tier-2 helpdesk operations.",
    tags: ['Google Workspace Admin', 'Odoo ERP Admin', 'Digital ID Production', 'Helpdesk Support'],
  },
  {
    period: '03.2026 – 06.2026',
    role: 'IT Practicum Trainee (OJT)',
    company: "Saint Mary's University",
    location: 'Bayombong, Nueva Vizcaya, PH',
    description:
      'Completed intensive technical practicum across university infrastructure: structured cabling, fiber optic fusion splicing, CCTV network deployment, campus wireless networking, and direct hardware support.',
    tags: ['Structured Cabling', 'Fiber Optic Splicing', 'CCTV Deployment', 'Hardware Diagnostics'],
  },
]

const TECH_MATRIX = [
  {
    category: 'Frontend',
    skills: ['JavaScript (ES6+)', 'React 19', 'JSX', 'HTML5 / Semantic UI', 'CSS3 / Grid / Flexbox', 'Vite', 'Tailwind CSS'],
  },
  {
    category: 'Backend & APIs',
    skills: ['Node.js', 'Express.js', 'RESTful APIs', 'Python', 'Java', 'C# / .NET'],
  },
  {
    category: 'Databases & Cloud',
    skills: ['MongoDB', 'MySQL', 'MariaDB', 'Firebase Firestore', 'Linux (Ubuntu)', 'Git / GitHub'],
  },
  {
    category: 'Systems & Testing',
    skills: ['Google Admin Console', 'Odoo ERP Admin', 'Postman', 'Mockoon (API Mock Testing)', 'VS Code'],
  },
]

const SOCIAL_LINKS = [
  { name: 'LinkedIn', url: 'https://linkedin.com', icon: <LinkedinOutlined /> },
  { name: 'GitHub', url: 'https://github.com/KKAnanayo', icon: <GithubOutlined /> },
  { name: 'Instagram', url: 'https://instagram.com', icon: <InstagramOutlined /> },
]

export default function App() {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [activeModalProject, setActiveModalProject] = useState(null)
  const [currentTime, setCurrentTime] = useState('')

  /* Philippine Time Clock (PHT / UTC+8) */
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Manila',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      }).format(now)
      setCurrentTime(timeStr)
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  /* Lock body scroll when modal is active */
  useEffect(() => {
    document.body.style.overflow = activeModalProject ? 'hidden' : ''
  }, [activeModalProject])

  const copyEmail = () => {
    navigator.clipboard.writeText('ananayokevinklein@gmail.com')
    setCopiedEmail(true)
    setTimeout(() => setCopiedEmail(false), 2400)
  }

  const scrollTo = id => {
    const el = document.getElementById(id.replace('#', ''))
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  /* GPU-Accelerated Mouse-Tracking Radial Spotlight */
  const handleCardMouseMove = e => {
    const card = e.currentTarget
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    card.style.setProperty('--mouse-x', `${x}px`)
    card.style.setProperty('--mouse-y', `${y}px`)
  }

  return (
    <div className="system-ui-root">
      {/* ────────────── AMBIENT LIGHTING & CANVAS DEPTH ────────────── */}
      <div className="ambient-lighting-canvas" aria-hidden="true">
        <div className="ambient-spotlight-top" />
        <div className="ambient-dot-grid" />
        <div className="ambient-noise-film" />
      </div>

      {/* ────────────── TOAST NOTIFICATION ────────────── */}
      <div className={`system-toast ${copiedEmail ? 'toast-visible' : ''}`} role="status" aria-live="polite">
        <CheckOutlined className="toast-check" />
        <span>Email copied to clipboard: <strong>ananayokevinklein@gmail.com</strong></span>
      </div>

      {/* ────────────── STICKY GLASSMORPHIC TOP BAR ────────────── */}
      <header className="system-topbar">
        <div className="topbar-inner">
          {/* Left: Monogram */}
          <a href="#hero" onClick={e => { e.preventDefault(); scrollTo('hero') }} className="topbar-monogram" aria-label="Kevin Ananayo — Home">
            <span className="monogram-badge">KA</span>
            <span className="monogram-name">Kevin Ananayo</span>
          </a>

          {/* Center: 3 Anchor Links */}
          <nav className="topbar-nav" role="navigation" aria-label="Main Navigation">
            {NAV_LINKS.map(item => (
              <a
                key={item.label}
                href={item.href}
                onClick={e => {
                  e.preventDefault()
                  scrollTo(item.href)
                }}
                className="topbar-link"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: One-Click Copy Email Button */}
          <div className="topbar-actions">
            <button
              onClick={copyEmail}
              className="btn-copy-email"
              title="Copy ananayokevinklein@gmail.com"
              aria-label="Copy Email Address"
            >
              {copiedEmail ? <CheckOutlined className="text-emerald" /> : <CopyOutlined />}
              <span>{copiedEmail ? 'Copied' : 'Copy Email'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* ────────────── HERO SECTION (ASYMMETRIC SPLIT LAYOUT) ────────────── */}
      <section id="hero" className="system-section hero-section">
        <div className="hero-split-grid">
          {/* Left Column: Punchy Value Proposition & CTA */}
          <div className="hero-primary-col">
            <div className="status-pill-inline">
              <span className="status-beacon" />
              <span className="status-label">Available for full-time & contract roles</span>
            </div>

            {/* Value Proposition: Under 12 Words with High-Craft Text Sheens */}
            <h1 className="hero-headline">
              Engineering <span className="text-sheen-white">resilient web applications</span> and{' '}
              <span className="text-sheen-cyan">enterprise IT infrastructure</span>.
            </h1>

            <p className="hero-body-text prose-readable">
              Full-Stack Developer and IT Systems Specialist in Nueva Vizcaya, Philippines. Combining 8 months of institutional IT operations at Saint Mary's University with production-focused React 19, Node.js, and cloud application engineering.
            </p>

            <div className="hero-cta-cluster">
              <button
                onClick={() => scrollTo('work')}
                className="btn-system-primary btn-shimmer-sweep"
              >
                <span>View Selected Work</span>
                <ArrowRightOutlined className="btn-icon-arrow" />
              </button>

              <button
                onClick={() => scrollTo('contact')}
                className="btn-system-secondary"
              >
                <span>Get in Touch</span>
              </button>
            </div>
          </div>

          {/* Right Column: Live Status & System Telemetry Preview */}
          <div className="hero-secondary-col">
            <div className="surface-card telemetry-card" onMouseMove={handleCardMouseMove}>
              <div className="telemetry-header">
                <div className="telemetry-meta">
                  <span className="mono-label">SYSTEM_STATUS</span>
                  <div className="telemetry-status-row">
                    <span className="status-dot-active" />
                    <span className="telemetry-state-text">Operational · GMT+8</span>
                  </div>
                </div>
                <div className="telemetry-clock">
                  <span className="clock-digits">{currentTime || '08:00:00 PM'}</span>
                </div>
              </div>

              <div className="telemetry-divider" />

              <div className="telemetry-body">
                <div className="telemetry-profile-row">
                  <img
                    src={profilePic}
                    alt="Kevin Klein Ananayo"
                    className="telemetry-avatar-img"
                  />
                  <div className="telemetry-profile-info">
                    <h2 className="telemetry-name">Kevin Klein Ananayo</h2>
                    <span className="mono-subtext">Full-Stack Engineer · COS IT Staff</span>
                    <span className="telemetry-location">📍 Bayombong, Nueva Vizcaya, PH</span>
                  </div>
                </div>

                <div className="telemetry-stats-grid">
                  <div className="telemetry-stat-item">
                    <span className="stat-number">08</span>
                    <span className="stat-caption">Mos IT Infrastructure</span>
                  </div>
                  <div className="telemetry-stat-item">
                    <span className="stat-number">04</span>
                    <span className="stat-caption">Production Applications</span>
                  </div>
                  <div className="telemetry-stat-item">
                    <span className="stat-number">25+</span>
                    <span className="stat-caption">Verified Technologies</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────── BENTO GRID SHOWCASE (3-COLUMN LAYOUT) ────────────── */}
      <section id="work" className="system-section">
        <div className="section-header-block">
          <span className="section-eyebrow">PORTFOLIO SHOWCASE</span>
          <h2 className="section-title">Selected Work</h2>
          <p className="section-subtitle prose-readable">
            Production web applications and progressive platforms designed for usability, scale, and operational clarity.
          </p>
        </div>

        {/* 3-Column Bento Grid */}
        <div className="bento-system-grid">
          {/* Top Project: 2x2 Feature Card with Interactive Browser Mockup */}
          <article
            className="surface-card bento-card-featured"
            onClick={() => setActiveModalProject(FEATURED_PROJECT)}
            tabIndex={0}
            role="button"
            onKeyDown={e => e.key === 'Enter' && setActiveModalProject(FEATURED_PROJECT)}
            onMouseMove={handleCardMouseMove}
          >
            <div className="featured-banner-area">
              <div className="browser-mockup-frame">
                {/* macOS Style Traffic Lights & Sleek URL Address Pill */}
                <div className="browser-chrome-bar">
                  <div className="browser-traffic-lights" aria-hidden="true">
                    <span className="traffic-dot dot-close" />
                    <span className="traffic-dot dot-min" />
                    <span className="traffic-dot dot-expand" />
                  </div>

                  <div className="browser-url-pill">
                    <span className="url-lock-icon" aria-hidden="true">🔒</span>
                    <span className="url-text">mrsbakers.ph/ordering</span>
                    <span className="url-status-badge">● LIVE</span>
                  </div>

                  <div className="browser-meta-tags">
                    <span className="system-tag-accent">{FEATURED_PROJECT.category}</span>
                    <span className="mono-meta-text">{FEATURED_PROJECT.year}</span>
                  </div>
                </div>

                {/* Browser Viewport Stage with Real Media & Floating UI Telemetry Badges */}
                <div className="browser-viewport-stage">
                  <div className="mockup-media-canvas">
                    <img
                      src={FEATURED_PROJECT.image}
                      alt={FEATURED_PROJECT.title}
                      className="featured-project-media"
                    />
                  </div>

                  {/* Floating Tactical UI Badges */}
                  <div className="mockup-floating-badge badge-top-right">
                    <span className="badge-beacon" />
                    <span>Live Ordering Engine</span>
                  </div>

                  <div className="mockup-floating-badge badge-bottom-left">
                    <span className="badge-icon">🛡️</span>
                    <span>Inventory Sync Protected</span>
                  </div>

                  <div className="mockup-floating-badge badge-bottom-right">
                    <span className="badge-icon">⚡</span>
                    <span>Zero Double-Bookings</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="featured-card-content">
              <div className="featured-title-row">
                <div>
                  <span className="mono-role-label">{FEATURED_PROJECT.role}</span>
                  <h3 className="card-heading-lg">{FEATURED_PROJECT.title}</h3>
                </div>
                <div className="action-circle-icon" title="View Project Specs">
                  <ArrowRightOutlined />
                </div>
              </div>

              <p className="card-body-text prose-readable">
                {FEATURED_PROJECT.summary}
              </p>

              {/* Bolded Key Metric Outcome */}
              <div className="card-outcome-banner">
                <span className="outcome-eyebrow">KEY OUTCOME:</span>
                <strong className="outcome-bold-text">{FEATURED_PROJECT.metric}</strong>
              </div>

              <div className="card-tags-footer">
                {FEATURED_PROJECT.tags.map(tag => (
                  <span key={tag} className="system-tag-subtle">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Secondary Project 1: 1x1 Card with Compact Mockup Frame */}
          <article
            className="surface-card bento-card-secondary"
            onClick={() => setActiveModalProject(SECONDARY_PROJECTS[0])}
            tabIndex={0}
            role="button"
            onKeyDown={e => e.key === 'Enter' && setActiveModalProject(SECONDARY_PROJECTS[0])}
            onMouseMove={handleCardMouseMove}
          >
            <div className="secondary-banner-area">
              <div className="compact-mockup-frame">
                <div className="compact-frame-header">
                  <div className="compact-terminal-dots" aria-hidden="true">
                    <span className="mini-dot dot-cyan" />
                    <span className="compact-url-text">itbytes.ph/catalog</span>
                  </div>
                  <div className="compact-meta-badges">
                    <span className="system-tag-accent">{SECONDARY_PROJECTS[0].category}</span>
                    <span className="mono-meta-text">{SECONDARY_PROJECTS[0].year}</span>
                  </div>
                </div>

                <div className="compact-viewport-stage">
                  <img
                    src={SECONDARY_PROJECTS[0].image}
                    alt={SECONDARY_PROJECTS[0].title}
                    className="secondary-project-media"
                  />
                  <div className="compact-floating-pill">
                    <span className="pill-dot pill-dot-cyan" />
                    <span>Hardware Cart Engine</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="secondary-card-content">
              <div className="secondary-title-row">
                <div>
                  <span className="mono-role-label">{SECONDARY_PROJECTS[0].role}</span>
                  <h3 className="card-heading-md">{SECONDARY_PROJECTS[0].title}</h3>
                </div>
                <div className="action-circle-icon">
                  <ArrowRightOutlined />
                </div>
              </div>

              {/* Bolded Key Metric Outcome */}
              <div className="card-outcome-banner">
                <span className="outcome-eyebrow">KEY OUTCOME:</span>
                <strong className="outcome-bold-text">{SECONDARY_PROJECTS[0].metric}</strong>
              </div>

              <div className="card-tags-footer">
                {SECONDARY_PROJECTS[0].tags.map(tag => (
                  <span key={tag} className="system-tag-subtle">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Secondary Project 2: 1x1 Card with Compact Mockup Frame */}
          <article
            className="surface-card bento-card-secondary"
            onClick={() => setActiveModalProject(SECONDARY_PROJECTS[1])}
            tabIndex={0}
            role="button"
            onKeyDown={e => e.key === 'Enter' && setActiveModalProject(SECONDARY_PROJECTS[1])}
            onMouseMove={handleCardMouseMove}
          >
            <div className="secondary-banner-area">
              <div className="compact-mockup-frame">
                <div className="compact-frame-header">
                  <div className="compact-terminal-dots" aria-hidden="true">
                    <span className="mini-dot dot-emerald" />
                    <span className="compact-url-text">vawcare-app.vercel.app</span>
                  </div>
                  <div className="compact-meta-badges">
                    <span className="system-tag-accent">{SECONDARY_PROJECTS[1].category}</span>
                    <span className="mono-meta-text">{SECONDARY_PROJECTS[1].year}</span>
                  </div>
                </div>

                <div className="compact-viewport-stage">
                  <img
                    src={SECONDARY_PROJECTS[1].image}
                    alt={SECONDARY_PROJECTS[1].title}
                    className="secondary-project-media"
                  />
                  <div className="compact-floating-pill">
                    <span className="pill-dot pill-dot-emerald" />
                    <span>Offline PWA Caching</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="secondary-card-content">
              <div className="secondary-title-row">
                <div>
                  <span className="mono-role-label">{SECONDARY_PROJECTS[1].role}</span>
                  <h3 className="card-heading-md">{SECONDARY_PROJECTS[1].title}</h3>
                </div>
                <div className="action-circle-icon">
                  <ArrowRightOutlined />
                </div>
              </div>

              {/* Bolded Key Metric Outcome */}
              <div className="card-outcome-banner">
                <span className="outcome-eyebrow">KEY OUTCOME:</span>
                <strong className="outcome-bold-text">{SECONDARY_PROJECTS[1].metric}</strong>
              </div>

              <div className="card-tags-footer">
                {SECONDARY_PROJECTS[1].tags.map(tag => (
                  <span key={tag} className="system-tag-subtle">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Freelance Project: Full-Width 3-Column Panoramic Bento Card */}
          <article
            className="surface-card bento-card-freelance"
            onClick={() => setActiveModalProject(FREELANCE_PROJECT)}
            tabIndex={0}
            role="button"
            onKeyDown={e => e.key === 'Enter' && setActiveModalProject(FREELANCE_PROJECT)}
            onMouseMove={handleCardMouseMove}
          >
            <div className="freelance-mockup-area">
              <div className="browser-mockup-frame">
                {/* macOS Style Traffic Lights & Sleek URL Address Pill */}
                <div className="browser-chrome-bar">
                  <div className="browser-traffic-lights" aria-hidden="true">
                    <span className="traffic-dot dot-close" />
                    <span className="traffic-dot dot-min" />
                    <span className="traffic-dot dot-expand" />
                  </div>

                  <div className="browser-url-pill">
                    <span className="url-lock-icon" aria-hidden="true">🔒</span>
                    <span className="url-text">inventory.triplej.ph</span>
                    <span className="url-status-badge">● CLOUD CONNECTED</span>
                  </div>

                  <div className="browser-meta-tags">
                    <span className="system-tag-accent tag-freelance">Freelance</span>
                    <span className="mono-meta-text">{FREELANCE_PROJECT.year}</span>
                  </div>
                </div>

                {/* Viewport Stage with Centered SVG Badge & Floating Badges */}
                <div className="browser-viewport-stage freelance-viewport">
                  <div className="mockup-media-canvas">
                    <img
                      src={FREELANCE_PROJECT.image}
                      alt={FREELANCE_PROJECT.title}
                      className="featured-project-media freelance-media"
                    />
                  </div>

                  {/* Floating Tactical Badges */}
                  <div className="mockup-floating-badge badge-top-right">
                    <span className="badge-beacon" />
                    <span>Multi-Branch POS Active</span>
                  </div>

                  <div className="mockup-floating-badge badge-bottom-left">
                    <span className="badge-icon">⚡</span>
                    <span>Barcode & Thermal Sync</span>
                  </div>

                  <div className="mockup-floating-badge badge-bottom-right">
                    <span className="badge-icon">🛡️</span>
                    <span>PIN-Secured Admin Control</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="freelance-card-content">
              <div className="freelance-client-badge">
                <span className="pill-dot pill-dot-emerald" />
                <span className="mono-label">VERIFIED FREELANCE CLIENT ENGAGEMENT</span>
              </div>

              <div className="featured-title-row">
                <div>
                  <span className="mono-role-label">{FREELANCE_PROJECT.role}</span>
                  <h3 className="card-heading-lg">{FREELANCE_PROJECT.title}</h3>
                </div>
                <div className="action-circle-icon" title="View Project Specs">
                  <ArrowRightOutlined />
                </div>
              </div>

              <p className="card-body-text prose-readable">
                {FREELANCE_PROJECT.summary}
              </p>

              {/* Bolded Key Metric Outcome */}
              <div className="card-outcome-banner">
                <span className="outcome-eyebrow">KEY OUTCOME:</span>
                <strong className="outcome-bold-text">{FREELANCE_PROJECT.metric}</strong>
              </div>

              <div className="card-tags-footer">
                {FREELANCE_PROJECT.tags.map(tag => (
                  <span key={tag} className="system-tag-subtle">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ────────────── ABOUT & BACKGROUND SECTION ────────────── */}
      <section id="about" className="system-section">
        <div className="section-header-block">
          <span className="section-eyebrow">BACKGROUND & METHODOLOGY</span>
          <h2 className="section-title">Engineering Discipline</h2>
        </div>

        <div className="about-split-grid">
          {/* Narrative & Career Milestones */}
          <div className="about-narrative-col">
            <div className="surface-card about-card" onMouseMove={handleCardMouseMove}>
              <h3 className="card-heading-md">Systems-First Development</h3>
              <p className="card-body-text prose-readable">
                I approach software development with an engineering rigor forged by 8 months of institutional IT infrastructure and systems administration at Saint Mary's University.
              </p>
              <p className="card-body-text prose-readable">
                Proficient across both <strong>Rapid Application Development (RAD)</strong> and <strong>Agile workflows</strong>, I build resilient full-stack applications with React 19, Node.js, and clean REST architectures—rigorously validated with Postman and Mockoon prior to production integration.
              </p>

              <div className="experience-list-container">
                <h4 className="mono-section-heading">VERIFIED INSTITUTIONAL EXPERIENCE</h4>
                <div className="experience-timeline">
                  {EXPERIENCE.map((item, idx) => (
                    <div key={idx} className="experience-entry">
                      <div className="entry-header">
                        <span className="mono-period">{item.period}</span>
                        <span className="entry-role-title">{item.role}</span>
                      </div>
                      <div className="entry-company-location">
                        <span>{item.company}</span>
                        <span className="bullet-sep">·</span>
                        <span>{item.location}</span>
                      </div>
                      <p className="entry-description prose-readable">{item.description}</p>
                      <div className="entry-tags-row">
                        {item.tags.map(t => (
                          <span key={t} className="system-tag-subtle">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Technical Stack Matrix */}
          <div className="about-matrix-col">
            <div className="surface-card matrix-card" onMouseMove={handleCardMouseMove}>
              <h3 className="card-heading-md">Technical Verification Matrix</h3>
              <div className="matrix-groups-list">
                {TECH_MATRIX.map(group => (
                  <div key={group.category} className="matrix-group">
                    <span className="mono-category-title">{group.category}</span>
                    <div className="matrix-skills-wrap">
                      {group.skills.map(skill => (
                        <span key={skill} className="system-skill-chip">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ────────────── CONTACT & COLLABORATION SECTION ────────────── */}
      <section id="contact" className="system-section">
        <div className="surface-card contact-cta-card" onMouseMove={handleCardMouseMove}>
          <div className="contact-card-inner">
            <span className="mono-label">INITIATE COLLABORATION</span>
            <h2 className="contact-headline">
              Ready to engineer your next <span className="text-sheen-white">digital product</span>?
            </h2>
            <p className="contact-subtext prose-readable">
              Currently open for full-stack engineering roles, technical contracting, and infrastructure consulting. Inquiries are answered within 24 hours.
            </p>

            {/* Email Copy Card */}
            <div className="contact-email-row">
              <div className="email-display-capsule">
                <span className="mono-email-text">ananayokevinklein@gmail.com</span>
                <button
                  onClick={copyEmail}
                  className="btn-copy-action"
                  title="Copy email address"
                  aria-label="Copy Email"
                >
                  {copiedEmail ? <CheckOutlined className="text-emerald" /> : <CopyOutlined />}
                  <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <a
                href="mailto:ananayokevinklein@gmail.com"
                className="btn-system-primary btn-shimmer-sweep"
              >
                <MailOutlined />
                <span>Send Direct Email</span>
              </a>
            </div>

            {/* Social Links Dock */}
            <div className="contact-social-dock">
              {SOCIAL_LINKS.map(s => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link-pill"
                >
                  {s.icon}
                  <span>{s.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ────────────── FOOTER ────────────── */}
      <footer className="system-footer">
        <div className="footer-inner-row">
          <div className="footer-left">
            <span className="footer-monogram">KA</span>
            <span className="footer-credit">
              Designed & Engineered by <strong>Kevin Klein Ananayo</strong>. Built with React 19 & Vite.
            </span>
          </div>

          <div className="footer-right">
            <button
              onClick={() => scrollTo('hero')}
              className="footer-top-btn"
              aria-label="Scroll to top"
            >
              Back to Top ↑
            </button>
            <span className="mono-meta-text">© {new Date().getFullYear()} ALL RIGHTS RESERVED</span>
          </div>
        </div>
      </footer>

      {/* ────────────── CASE STUDY DETAIL MODAL ────────────── */}
      {activeModalProject && (
        <div
          className="modal-system-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveModalProject(null)}
        >
          <div className="surface-elevated modal-system-dialog" onClick={e => e.stopPropagation()}>
            <button
              className="modal-close-icon"
              onClick={() => setActiveModalProject(null)}
              aria-label="Close project modal"
            >
              <CloseOutlined />
            </button>

            <div className="modal-header-row">
              <div className="modal-thumb-box">
                <img
                  src={activeModalProject.image}
                  alt={activeModalProject.title}
                  className="modal-thumb-img"
                />
              </div>
              <div className="modal-header-text">
                <span className="mono-meta-text">{activeModalProject.category} · {activeModalProject.year}</span>
                <h3 className="modal-heading-title">{activeModalProject.title}</h3>
                <span className="mono-role-label">Role: {activeModalProject.role}</span>
              </div>
            </div>

            <div className="modal-content-body">
              <div className="modal-block">
                <span className="mono-label">PROJECT_SUMMARY</span>
                <p className="card-body-text prose-readable">{activeModalProject.longDescription}</p>
              </div>

              <div className="modal-block">
                <span className="mono-label">VERIFIED_METRIC_OUTCOME</span>
                <div className="modal-metric-card">
                  <strong className="outcome-bold-text">{activeModalProject.metric}</strong>
                </div>
              </div>

              <div className="modal-block">
                <span className="mono-label">TECHNOLOGY_STACK</span>
                <div className="card-tags-footer">
                  {activeModalProject.tags.map(t => (
                    <span key={t} className="system-tag-subtle">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="modal-actions-bar">
                {activeModalProject.link && (
                  <a
                    href={activeModalProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-system-primary"
                  >
                    <GlobalOutlined />
                    <span>Launch Application</span>
                  </a>
                )}
                {activeModalProject.github && (
                  <a
                    href={activeModalProject.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-system-secondary"
                  >
                    <GithubOutlined />
                    <span>Repository</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
