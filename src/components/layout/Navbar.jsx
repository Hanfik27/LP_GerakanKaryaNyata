import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/navigation'

/**
 * Navbar
 * Sticky, responsive navigation bar with scroll-aware background,
 * smooth-scroll anchor links, and an animated mobile menu.
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('beranda')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Track which section is currently in view to highlight the active link
  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const handleNavClick = useCallback((e, id) => {
    e.preventDefault()
    const target = document.getElementById(id)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    setIsOpen(false)
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-lg shadow-sm border-b border-slate-100'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="container-custom flex items-center justify-between py-4"
        aria-label="Navigasi utama"
      >
        {/* Logo */}
        <a
          href="#beranda"
          onClick={(e) => handleNavClick(e, 'beranda')}
          className="flex items-center gap-2.5 group"
        >
          <span className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-merah-600 via-merah-500 to-emas-500 shadow-glow transition-transform duration-300 group-hover:scale-105">
            <img src="/logo.png" alt="Logo" className="w-90 h-90 object-contain" />
          </span>
          <span className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900">
            Gerakan{' '}
            <span className="text-merah-600">Karya Nyata</span>
          </span>
        </a>

        {/* Desktop menu */}
        <ul className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className={`relative px-4 py-2 text-sm font-medium rounded-full transition-colors duration-200 ${
                  activeSection === link.id
                    ? 'text-merah-700'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
                aria-current={activeSection === link.id ? 'page' : undefined}
              >
                {activeSection === link.id && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-merah-50 -z-10"
                    transition={{ type: 'spring', duration: 0.5 }}
                  />
                )}
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Desktop */}
        <a
          href="#bergabung"
          onClick={(e) => handleNavClick(e, 'bergabung')}
          className="hidden lg:inline-flex items-center justify-center rounded-full bg-merah-600 px-6 py-2.5 text-sm font-semibold text-white shadow-glow transition-all duration-300 hover:bg-merah-700 hover:-translate-y-0.5"
        >
          Bergabung
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="lg:hidden inline-flex items-center justify-center rounded-full p-2.5 text-slate-700 hover:bg-slate-100 transition-colors"
          aria-label={isOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-lg border-b border-slate-100 shadow-lg"
          >
            <ul className="container-custom flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleNavClick(e, link.id)}
                    className={`block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      activeSection === link.id
                        ? 'bg-merah-50 text-merah-700'
                        : 'text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#bergabung"
                  onClick={(e) => handleNavClick(e, 'bergabung')}
                  className="block rounded-xl bg-merah-600 px-4 py-3 text-center text-base font-semibold text-white shadow-glow"
                >
                  Bergabung
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
