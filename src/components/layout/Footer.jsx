import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { socialLinks, footerColumns } from '../../data/footer'
import { navLinks } from '../../data/navigation'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations'

/**
 * Footer
 * Site footer with brand block, navigation columns, social icons,
 * and copyright notice.
 */
export default function Footer() {
  const handleNavClick = (e, id) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer
      id="kontak"
      className="relative bg-slate-950 text-slate-300 pt-20 pb-8 overflow-hidden"
    >
      <div
        className="absolute -top-1/2 left-1/2 -translate-x-1/2 h-[28rem] w-[28rem] rounded-full bg-merah-700/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative">
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10"
        >
          {/* Brand */}
          <motion.div variants={fadeUp} className="flex flex-col gap-4 lg:col-span-2">
            <a href="#beranda" onClick={(e) => handleNavClick(e, 'beranda')} className="flex items-center gap-2.5 w-fit">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-merah-600 via-merah-500 to-emas-500 shadow-glow overflow-hidden">
                <img src="/logo.png" alt="Logo" className="w-90 h-90 object-contain" />
              </span>
              <span className="font-display text-xl font-bold text-white">
                Gerakan Karya Nyata
              </span>
            </a>
            <p className="text-sm sm:text-base leading-relaxed text-slate-400 max-w-md">
              Gerakan kolaboratif anak muda Indonesia yang berfokus pada
              pendidikan, teknologi, lingkungan, dan kewirausahaan untuk
              membangun masa depan bangsa yang lebih cerah.
            </p>
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map((social) => {
                const Icon = Icons[social.icon] || Icons.Globe
                return (
                  <a
                    key={social.id}
                    href={social.href}
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:bg-merah-600 hover:text-white hover:border-merah-600 hover:-translate-y-1"
                  >
                    <Icon size={18} />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Navigation columns */}
          {footerColumns.map((column) => (
            <motion.div key={column.title} variants={fadeUp} className="flex flex-col gap-4">
              <h3 className="font-display text-sm font-bold uppercase tracking-widest text-white">
                {column.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        const id = link.href.replace('#', '')
                        if (document.getElementById(id)) handleNavClick(e, id)
                      }}
                      className="text-sm sm:text-base text-slate-400 transition-colors duration-200 hover:text-emas-300"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom bar */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-center sm:text-left"
        >
          <p className="text-sm text-slate-500">
            © 2026 Gerakan Karya Nyata. Seluruh hak cipta dilindungi.
          </p>
          <nav aria-label="Tautan footer" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleNavClick(e, link.id)}
                className="text-sm text-slate-500 transition-colors hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </motion.div>
      </div>
    </footer>
  )
}
