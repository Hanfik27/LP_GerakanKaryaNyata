import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { fadeUp, scaleIn, staggerContainer, viewportOnce } from '../../lib/animations'

/**
 * CallToAction
 * High-impact closing CTA before the footer with a modern gradient
 * background and floating decorative elements.
 */
export default function CallToAction() {
  return (
    <section id="bergabung" className="relative overflow-hidden py-20 md:py-28" aria-label="Ajakan bergabung">
      <div className="absolute inset-0 bg-cta-gradient" aria-hidden="true" />
      <div className="absolute inset-0 bg-grid-light opacity-60" aria-hidden="true" />
      <div className="absolute inset-0 bg-noise" aria-hidden="true" />

      {/* Floating decorative shapes */}
      <div
        className="absolute top-10 left-10 h-24 w-24 rounded-3xl border border-white/20 rotate-12 animate-float hidden md:block"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-16 h-32 w-32 rounded-full border border-emas-300/30 animate-float-delayed hidden md:block"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 right-1/4 h-16 w-16 rounded-2xl bg-emas-400/20 -translate-y-1/2 animate-pulse-soft hidden lg:block"
        aria-hidden="true"
      />

      <div className="container-custom relative">
        <motion.div
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="flex flex-col items-center text-center gap-6 max-w-3xl mx-auto"
        >
          <motion.span
            variants={scaleIn}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-widest text-emas-200 backdrop-blur-sm"
          >
            <Sparkles size={14} />
            Bergabung Sekarang
          </motion.span>

          <motion.h2
            variants={fadeUp}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white text-balance"
          >
            Saatnya Memberikan{' '}
            <span className="bg-gradient-to-r from-emas-300 via-emas-100 to-white bg-clip-text text-transparent">
              Dampak Nyata
            </span>
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-base sm:text-lg md:text-xl text-slate-200 leading-relaxed text-balance max-w-2xl"
          >
            Bersama kita bisa menciptakan perubahan untuk Indonesia yang lebih
            maju. Jadilah bagian dari ribuan anak muda yang sudah memulai
            langkah pertama mereka.
          </motion.p>

          <motion.div variants={fadeUp} className="pt-2">
            <a href="#bergabung" className="btn-light group">
              Gabung Sekarang
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
