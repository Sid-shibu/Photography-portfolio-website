import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom'
import { useState, useEffect, useRef } from 'react'
import { client, urlFor } from './sanityClient'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useInView,
} from 'framer-motion'
import About from './About'
import ProjectsView from './ProjectsView'
import Blog from './Blog'
import Contact from './Contact'
import logo from './assets/sidharth-logo.png'

/* ═══════════════════════════════════════════════════════════════
   ANIMATION PRIMITIVES — reusable building blocks
   ═══════════════════════════════════════════════════════════════ */

/**
 * SplitReveal — animates each word in `text` as a masked slide-up.
 * Mugen uses this on every headline.
 * Usage: <SplitReveal text="Design That Moves" delay={0.3} />
 */
function SplitReveal({ text, className = '', delay = 0, once = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin: '0px 0px -80px 0px' })
  const words = text.split(' ')

  return (
    <span ref={ref} className={`inline-flex flex-wrap gap-x-[0.25em] ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block">
          <motion.span
            className="inline-block"
            initial={{ y: '110%', opacity: 0 }}
            animate={inView ? { y: '0%', opacity: 1 } : {}}
            transition={{
              duration: 0.75,
              ease: [0.16, 1, 0.3, 1],
              delay: delay + i * 0.065,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  )
}

/**
 * FadeUp — generic scroll-triggered fade + translate.
 * Usage: <FadeUp delay={0.2}><p>...</p></FadeUp>
 */
function FadeUp({ children, delay = 0, className = '', once = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin: '0px 0px -60px 0px' })
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  )
}

/**
 * LineReveal — a horizontal rule that grows from 0 → full width on scroll.
 * Mugen uses thin lines between sections as pacing devices.
 */
function LineReveal({ delay = 0, className = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  return (
    <motion.div
      ref={ref}
      className={`h-px bg-neutral-800 ${className}`}
      initial={{ scaleX: 0, originX: 0 }}
      animate={inView ? { scaleX: 1 } : {}}
      transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay }}
    />
  )
}

/**
 * Marquee — infinite scrolling ticker, Mugen uses it for "MUGEN © STUDIO" repeat.
 * Usage: <Marquee items={['Photography', 'Sidharth Shibu', '©']} speed={30} />
 */
function Marquee({ items, speed = 35, className = '' }) {
  return (
    <div className={`overflow-hidden whitespace-nowrap flex ${className}`}>
      {[0, 1].map((n) => (
        <motion.div
          key={n}
          className="flex shrink-0"
          animate={{ x: ['0%', '-100%'] }}
          transition={{ duration: speed, ease: 'linear', repeat: Infinity }}
        >
          {items.map((item, i) => (
            <span
              key={i}
              className="inline-block px-8 text-[11px] font-mono tracking-[0.3em] uppercase text-neutral-600"
            >
              {item}
            </span>
          ))}
        </motion.div>
      ))}
    </div>
  )
}

/**
 * MagneticButton — cursor pulls the button toward the mouse.
 * Mugen uses this on primary CTAs.
 * Usage: wrap any button in <MagneticButton>...</MagneticButton>
 */
function MagneticButton({ children, strength = 0.35 }) {
  const ref = useRef(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 20 })
  const sy = useSpring(y, { stiffness: 200, damping: 20 })

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * strength)
    y.set((e.clientY - cy) * strength)
  }
  const handleMouseLeave = () => { x.set(0); y.set(0) }

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {children}
    </motion.div>
  )
}

/**
 * ParallaxSection — children shift at a slower scroll rate, creating depth.
 * Usage: <ParallaxSection speed={0.3}><img .../></ParallaxSection>
 */
function ParallaxSection({ children, speed = 0.2, className = '' }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [`${speed * -100}px`, `${speed * 100}px`])
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  )
}

/**
 * CounterUp — animates a number from 0 to target when in view.
 * Usage: <CounterUp target={100} suffix="+" />
 */
function CounterUp({ target, suffix = '', prefix = '', duration = 2 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const steps = 60
    const increment = target / steps
    const interval = (duration * 1000) / steps
    const timer = setInterval(() => {
      start += increment
      if (start >= target) { setCount(target); clearInterval(timer) }
      else setCount(Math.floor(start))
    }, interval)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

/* ═══════════════════════════════════════════════════════════════
   CURSOR — custom dot + ring cursor (Mugen hallmark)
   Remove if you want the system cursor back.
   ═══════════════════════════════════════════════════════════════ */
function CustomCursor() {
  const cursorDot = useRef(null)
  const cursorRing = useRef(null)
  const ringX = useMotionValue(0)
  const ringY = useMotionValue(0)
  const springX = useSpring(ringX, { stiffness: 120, damping: 18 })
  const springY = useSpring(ringY, { stiffness: 120, damping: 18 })

  useEffect(() => {
    const move = (e) => {
      if (cursorDot.current) {
        cursorDot.current.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`
      }
      ringX.set(e.clientX - 20)
      ringY.set(e.clientY - 20)
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [ringX, ringY])

  return (
    <>
      {/* Dot */}
      <div
        ref={cursorDot}
        className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[99999] mix-blend-difference"
        style={{ willChange: 'transform' }}
      />
      {/* Ring */}
      <motion.div
        style={{ x: springX, y: springY }}
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-white/30 pointer-events-none z-[99998] mix-blend-difference"
      />
    </>
  )
}

/* ═══════════════════════════════════════════════════════════════
   PAGE TRANSITION WRAPPER
   ═══════════════════════════════════════════════════════════════ */
function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

/* ═══════════════════════════════════════════════════════════════
   NAV
   ═══════════════════════════════════════════════════════════════ */
function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { to: '/', label: 'Home' },
    { to: '/photography', label: 'Photography' },
    { to: '/videography', label: 'Videography' },
    { to: '/blog', label: 'Blog' },
    { to: '/about', label: 'About' },
  ]

  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`w-full px-6 md:px-10 py-5 flex justify-between items-center sticky top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-neutral-900 bg-[#080808]/90 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      {/* Logo */}
      <Link to="/" className="flex items-center gap-3 group">
        <img src={logo} alt="Logo" className="w-7 h-7 object-contain invert" />
        <span className="text-[11px] font-mono tracking-[0.2em] text-white uppercase hidden md:inline">
          Sidharth Shibu
        </span>
      </Link>

      {/* Links */}
      <div className="flex items-center gap-7 text-[11px] font-mono tracking-[0.12em] uppercase">
        {links.map(({ to, label }) => {
          const active = location.pathname === to
          return (
            <Link
              key={to}
              to={to}
              className={`relative transition-colors duration-200 ${
                active ? 'text-white' : 'text-neutral-600 hover:text-white'
              }`}
            >
              {label}
              {active && (
                <motion.span
                  layoutId="nav-indicator"
                  className="absolute -bottom-1 left-0 right-0 h-px bg-white"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
            </Link>
          )
        })}
        <MagneticButton>
          <Link
            to="/contact"
            className="px-4 py-2 border border-white text-white text-[10px] font-mono tracking-[0.18em] uppercase hover:bg-white hover:text-black transition-all duration-300"
          >
            Contact
          </Link>
        </MagneticButton>
      </div>
    </motion.nav>
  )
}

/* ═══════════════════════════════════════════════════════════════
   HOME VIEW
   ═══════════════════════════════════════════════════════════════ */
function HomeView() {
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    client.fetch('*[_type == "project"] | order(genre asc)').then((data) => setFeatured(data || []))
  }, [])

  return (
    <PageTransition>
      <div className="min-h-screen" style={{ cursor: 'none' }}>

        {/* ── Hero ───────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 pt-24 pb-32 md:pt-36 md:pb-40 relative">

          {/* Ambient glow — ░░ LIQUID / SHADER HOOK ░░
              Drop a <canvas> WebGL shader here (e.g. OGL, Three.js, or
              react-ogl) for an animated liquid background. A simplex-noise
              displacement blob at 5% opacity over #080808 is the Mugen look.
              Libraries: ogl, @react-three/fiber, curtainsjs */}
          <div
            className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none"
            style={{
              background: 'radial-gradient(circle at center, rgba(255,255,255,0.03) 0%, transparent 70%)',
            }}
          />

          <div className="relative">
            <motion.p
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1, duration: 0.6 }}
              className="text-[10px] font-mono text-neutral-600 tracking-[0.3em] uppercase mb-8"
            >
              [00] — Visual Artist
            </motion.p>

            {/* ░░ SPLIT-TEXT HERO — Mugen signature ░░ */}
            <h1
              className="text-[clamp(3.5rem,10vw,8.5rem)] font-black tracking-[-0.04em] leading-[0.92] text-white mb-10"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              <SplitReveal text="Photography" delay={0.15} />
              <br />
              <SplitReveal text="& Film" delay={0.3} className="text-neutral-500" />
            </h1>

            <LineReveal delay={0.5} className="mb-10 max-w-md" />

            <FadeUp delay={0.55} className="flex flex-col md:flex-row items-start gap-8">
              <p className="max-w-sm text-sm text-neutral-500 leading-relaxed">
                Visual storytelling through light, motion, and perspective.
                Based everywhere the light is interesting.
              </p>
              <div className="flex gap-4 mt-1">
                <MagneticButton>
                  <Link
                    to="/photography"
                    className="px-7 py-3 bg-white text-black text-[11px] font-mono tracking-[0.15em] uppercase hover:bg-neutral-200 transition-colors duration-300"
                  >
                    View Work
                  </Link>
                </MagneticButton>
                <MagneticButton>
                  <Link
                    to="/contact"
                    className="px-7 py-3 border border-neutral-700 text-white text-[11px] font-mono tracking-[0.15em] uppercase hover:border-white transition-colors duration-300"
                  >
                    Contact
                  </Link>
                </MagneticButton>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* ── Marquee ticker ─────────────────────────────────────── */}
        <div className="border-y border-neutral-900 py-4">
          <Marquee
            items={[
              'Sidharth Shibu', '©', 'Photography', '—', 'Videography', '—',
              'Visual Arts', '©', 'Since 2020', '—',
            ]}
            speed={40}
          />
        </div>

        {/* ── Stats row ──────────────────────────────────────────── */}
        <FadeUp className="max-w-7xl mx-auto px-6 md:px-10 py-20 grid grid-cols-3 gap-8 border-b border-neutral-900">
          {[
            
            { value: 4, suffix: ' yrs', label: 'Experience' }
            
          ].map(({ value, suffix, label }, i) => (
            <FadeUp key={i} delay={i * 0.1}>
              <p className="text-4xl md:text-5xl font-black text-white tracking-tight">
                <CounterUp target={value} suffix={suffix} />
              </p>
              <p className="text-[10px] font-mono text-neutral-600 tracking-[0.2em] uppercase mt-2">
                {label}
              </p>
            </FadeUp>
          ))}
        </FadeUp>

        {/* ── Featured work ──────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-24">
          <FadeUp className="flex items-end justify-between mb-16">
            <div>
              <p className="text-[10px] font-mono text-neutral-600 tracking-[0.25em] uppercase mb-4">
                [01] Selected Work
              </p>
              <h2
                className="text-4xl md:text-5xl font-black tracking-tight text-white"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                <SplitReveal text="Featured Projects" />
              </h2>
            </div>
            <Link
              to="/photography"
              className="hidden md:flex items-center gap-2 text-[10px] font-mono text-neutral-600 hover:text-white transition-colors tracking-[0.15em] uppercase"
            >
              All work
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </FadeUp>

          {/* ░░ GENRE CATEGORIZATION — projects grouped by genre ░░ */}
          <div className="space-y-12">
            {featured.length > 0 ? (
              Object.entries(
                featured.reduce((groups, project) => {
                  const genre = project.genre || 'Uncategorized'
                  if (!groups[genre]) groups[genre] = []
                  groups[genre].push(project)
                  return groups
                }, {})
              ).map(([genre, projects], groupIndex) => (
                <div key={genre}>
                  {/* Genre heading */}
                  <FadeUp>
                    <div className="flex items-center gap-6 mb-8 pb-4 border-b border-neutral-900">
                      <span className="text-[10px] font-mono text-neutral-700">
                        [{String(groupIndex + 1).padStart(2, '0')}]
                      </span>
                      <h3 className="text-2xl md:text-3xl font-black text-white">
                        {genre}
                      </h3>
                      <span className="text-[10px] font-mono text-neutral-600 ml-auto">
                        {projects.length} {projects.length === 1 ? 'project' : 'projects'}
                      </span>
                    </div>
                  </FadeUp>

                  {/* Projects grid under this genre */}
                  <div className="space-y-0">
                    {projects.map((p, i) => (
                      <FeaturedRow key={i} project={p} index={i} hideTitle />
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-neutral-700 text-sm font-mono py-20 text-center">
                Loading...
              </p>
            )}
          </div>
        </section>

        {/* ── Parallax image break ───────────────────────────────── */}
        {/* ░░ PARALLAX HOOK — replace with real cover image ░░ */}
        <ParallaxSection speed={0.15} className="h-[50vh] bg-neutral-950">
          <div className="w-full h-[60vh] bg-gradient-to-br from-neutral-900 to-[#080808] flex items-center justify-center">
            <p className="text-[10px] font-mono text-neutral-800 tracking-[0.4em] uppercase">
              — Place a hero cover image or reel here —
            </p>
          </div>
        </ParallaxSection>

        {/* ── CTA ────────────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 md:px-10 py-32">
          <FadeUp>
            <LineReveal className="mb-16" />
            <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8">
              <h2
                className="text-4xl md:text-6xl font-black tracking-tight text-white max-w-xl leading-[0.95]"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                <SplitReveal text="Let's create something" />
                <br />
                <SplitReveal text="remarkable." delay={0.2} className="text-neutral-500" />
              </h2>
              <MagneticButton>
                <Link
                  to="/contact"
                  className="px-10 py-5 bg-white text-black font-bold text-[11px] font-mono tracking-[0.2em] uppercase hover:bg-neutral-100 transition-colors duration-300"
                >
                  Start a Project
                </Link>
              </MagneticButton>
            </div>
          </FadeUp>
        </section>

      </div>
    </PageTransition>
  )
}

/**
 * FeaturedRow — editorial list row with image reveal on hover.
 * This is the Mugen "[01] Quantum — Brand Strategy" list style.
 */
function FeaturedRow({ project, index, hideTitle }) {
  const [hovered, setHovered] = useState(false)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    mouseX.set(e.clientX - rect.left)
    mouseY.set(e.clientY - rect.top)
  }

  return (
    <Link to="/photography">
      <div
        className="relative group border-b border-neutral-900 py-8 flex items-center justify-between gap-6 cursor-pointer"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseMove={handleMouseMove}
      >
        {/* Number + title (or just number if hideTitle) */}
        <div className="flex items-center gap-6 min-w-0">
          <span className="text-[10px] font-mono text-neutral-700 w-8 shrink-0">
            [{String(index + 1).padStart(2, '0')}]
          </span>
          {!hideTitle && (
            <motion.h3
              animate={{ x: hovered ? 8 : 0 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="text-xl md:text-2xl font-bold text-white truncate"
            >
              {project.title || 'Untitled'}
            </motion.h3>
          )}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-8 shrink-0">
          <span className="hidden md:block text-[10px] font-mono text-neutral-600 tracking-[0.15em] uppercase">
            {project.mediaType}
          </span>
          <motion.span
            animate={{ x: hovered ? 0 : -6, opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.25 }}
            className="text-[10px] font-mono text-neutral-400 tracking-widest flex items-center gap-2"
          >
            View
            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </motion.span>
        </div>

        {/* Floating image on hover — Mugen signature */}
        <AnimatePresence>
          {hovered && project?.coverImage && (
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="absolute pointer-events-none z-20 w-48 h-32 overflow-hidden rounded shadow-2xl border border-neutral-800"
              style={{
                // ░░ CUSTOM CURSOR IMAGE HOOK — swap motionValue tracking
                // for a fully cursor-following image by using mouseX/mouseY here ░░
                left: '40%',
                top: '-20px',
              }}
            >
              <img
                src={urlFor(project.coverImage).width(400).height(260).url()}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Link>
  )
}

/* ═══════════════════════════════════════════════════════════════
   FOOTER
   ═══════════════════════════════════════════════════════════════ */
function Footer() {
  return (
    <footer className="border-t border-neutral-900 mt-0">
      {/* Big text footer — Mugen style */}
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-20 pb-8 overflow-hidden">
        <p
          className="text-[clamp(4rem,12vw,10rem)] font-black tracking-[-0.05em] text-neutral-900 leading-none select-none"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          SIDHARTH©
        </p>
      </div>

      <LineReveal className="mx-6 md:mx-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 grid grid-cols-2 md:grid-cols-4 gap-10">
        <div>
          <p className="text-[10px] font-mono text-neutral-700 tracking-[0.2em] uppercase mb-4">
            Navigation
          </p>
          {[['/', 'Home'], ['/photography', 'Photography'], ['/videography', 'Videography'], ['/about', 'About']].map(
            ([to, label]) => (
              <Link key={to} to={to} className="block text-sm text-neutral-500 hover:text-white transition-colors py-1">
                {label}
              </Link>
            )
          )}
        </div>
        <div>
          <p className="text-[10px] font-mono text-neutral-700 tracking-[0.2em] uppercase mb-4">
            Social
          </p>
          {['Instagram', 'Twitter', 'LinkedIn', 'Behance'].map((s) => (
            <a key={s} href="#" className="block text-sm text-neutral-500 hover:text-white transition-colors py-1">
              {s}
            </a>
          ))}
        </div>
        <div className="col-span-2 md:col-span-2 flex flex-col justify-between">
          <div>
            <p className="text-[10px] font-mono text-neutral-700 tracking-[0.2em] uppercase mb-4">
              Contact
            </p>
            <a
              href="mailto:hello@sidharthshibu.com"
              className="text-white text-lg font-medium hover:text-neutral-300 transition-colors"
            >
              hello@sidharthshibu.com
            </a>
          </div>
          <p className="text-[10px] font-mono text-neutral-800 mt-8">
            © {new Date().getFullYear()} Sidharth Shibu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

/* ═══════════════════════════════════════════════════════════════
   APP ROOT
   ═══════════════════════════════════════════════════════════════ */
function AppInner() {
  const location = useLocation()
  return (
    <div
      className="min-h-screen bg-[#080808] text-[#f0f0f0] antialiased selection:bg-white selection:text-black"
      style={{ cursor: 'none' }}
    >
      {/* Custom cursor — comment out to use system cursor */}
      <CustomCursor />

      <Nav />

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomeView />} />
          <Route path="/photography" element={<PageTransition><ProjectsView filterType="photography" /></PageTransition>} />
          <Route path="/videography" element={<PageTransition><ProjectsView filterType="videography" /></PageTransition>} />
          <Route path="/blog" element={<PageTransition><Blog /></PageTransition>} />
          <Route path="/about" element={<PageTransition><About /></PageTransition>} />
          <Route path="/contact" element={<PageTransition><Contact /></PageTransition>} />
        </Routes>
      </AnimatePresence>

      <Footer />
    </div>
  )
}

export default function App() {
  return (
    <Router>
      <AppInner />
    </Router>
  )
}
