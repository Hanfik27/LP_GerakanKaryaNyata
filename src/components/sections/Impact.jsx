import { motion } from 'framer-motion'
import StatCard from '../ui/StatCard'
import { impactStats } from '../../data/stats'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations'

/**
 * Impact
 * "Statistik Dampak" section with animated counters on a dark,
 * gradient background to create visual contrast.
 */
export default function Impact() {
  return (
    <section
      id="dampak"
      className="section-padding relative overflow-hidden bg-slate-900"
      aria-labelledby="dampak-heading"
    >
      {/* Background layers */}
      <div className="absolute inset-0 bg-cta-gradient opacity-90" aria-hidden="true" />
      <div className="absolute inset-0 bg-grid-light" aria-hidden="true" />
      <div
        className="absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-emas-400/20 blur-3xl animate-pulse-soft"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-32 right-1/4 h-80 w-80 rounded-full bg-merah-400/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-custom relative flex flex-col items-center gap-14">
        <motion.div
          className="flex flex-col items-center gap-4 text-center"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <span className="eyebrow border-white/20 bg-white/10 text-emas-300">
            Dampak Nyata
          </span>
          <h2
            id="dampak-heading"
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white text-balance max-w-3xl"
          >
            Bersama, Kita Sudah{' '}
            <span className="bg-gradient-to-r from-emas-300 to-emas-100 bg-clip-text text-transparent">
              Melangkah Jauh
            </span>
          </h2>
          <p className="max-w-2xl text-base sm:text-lg text-slate-300 leading-relaxed text-balance">
            Setiap angka di bawah ini adalah cerita perjuangan, kolaborasi,
            dan harapan dari anak-anak muda di seluruh penjuru Indonesia.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full"
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {impactStats.map((stat) => (
            <StatCard
              key={stat.id}
              icon={stat.icon}
              value={stat.value}
              suffix={stat.suffix}
              label={stat.label}
            />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
