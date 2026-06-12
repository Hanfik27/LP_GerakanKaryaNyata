import { motion } from 'framer-motion'
import {
  ArrowRight,
  PlayCircle,
  Lightbulb,
  GraduationCap,
  Code2,
  HeartHandshake,
  Sparkles,
} from 'lucide-react'
import { fadeUp, fadeIn, staggerContainer } from '../../lib/animations'

const floatingChips = [
  {
    icon: GraduationCap,
    label: 'Pendidikan untuk Semua',
    position: 'top-6 -left-4 sm:-left-10',
    delay: 'animate-float',
    color: 'text-biru-600 bg-biru-50',
  },
  {
    icon: Code2,
    label: 'Inovasi Teknologi',
    position: 'top-1/3 -right-4 sm:-right-10',
    delay: 'animate-float-delayed',
    color: 'text-merah-600 bg-merah-50',
  },
  {
    icon: HeartHandshake,
    label: 'Gotong Royong',
    position: 'bottom-10 left-2 sm:left-6',
    delay: 'animate-float',
    color: 'text-emas-600 bg-emas-50',
  },
]

/**
 * Hero
 * First-impression section with headline, CTAs, and an animated
 * illustration representing collaboration, technology, and education.
 */
export default function Hero() {
  const handleScrollTo = (id) => (e) => {
    e.preventDefault()
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="beranda"
      className="relative overflow-hidden bg-hero-gradient pt-32 pb-20 md:pt-40 md:pb-28"
      aria-label="Hero"
    >
      {/* Decorative background grid + blobs */}
      <div className="absolute inset-0 bg-grid [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,#000_40%,transparent_100%)]" />
      <div
        className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-merah-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute top-1/2 -left-32 h-96 w-96 rounded-full bg-biru-200/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-40 left-1/2 -translate-x-1/2 h-[30rem] w-[30rem] rounded-full bg-gradient-to-t from-emas-200/10 via-emas-300/5 to-transparent blur-3xl"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-1/2 bg-gradient-to-r from-transparent via-merah-300/50 to-transparent"
        aria-hidden="true"
      />

      <div className="container-custom relative grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text content */}
        <motion.div
          className="flex flex-col items-start text-left gap-6"
          variants={staggerContainer(0.15)}
          initial="hidden"
          animate="show"
        >
          <motion.span variants={fadeUp} className="eyebrow">
            <Sparkles size={14} className="text-merah-600" />
            Gerakan Anak Muda Indonesia
          </motion.span>

          <motion.h1
            variants={fadeUp}
            className="text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-extrabold leading-[1.08] text-slate-900 text-balance"
          >
            Berkarya{' '}
            <span className="relative inline-block">
              <span className="gradient-text">untuk Indonesia</span>
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 300 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9C58 2 130 2 298 9"
                  stroke="url(#underline-gradient)"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                <defs>
                  <linearGradient id="underline-gradient" x1="0" y1="0" x2="300" y2="0">
                    <stop offset="0%" stopColor="#dc2626" />
                    <stop offset="50%" stopColor="#fbbf24" />
                    <stop offset="100%" stopColor="#2563eb" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="max-w-xl text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed text-balance"
          >
            Setiap ide, inovasi, dan aksi nyata adalah kontribusi untuk masa
            depan Indonesia yang lebih baik. Mari bergerak bersama generasi
            muda dari Sabang sampai Merauke.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto pt-2"
          >
            <a
              href="#bergabung"
              onClick={handleScrollTo('bergabung')}
              className="btn-primary group"
            >
              Mulai Berkarya
              <ArrowRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a
              href="#tentang"
              onClick={handleScrollTo('tentang')}
              className="btn-secondary group"
            >
              <PlayCircle
                size={18}
                className="text-merah-600 transition-transform duration-300 group-hover:scale-110"
              />
              Pelajari Lebih Lanjut
            </a>
          </motion.div>

          {/* Quick trust indicators */}
          <motion.div
            variants={fadeUp}
            className="flex flex-wrap items-center gap-x-8 gap-y-3 pt-6 border-t border-slate-200/70 w-full mt-2"
          >
            {[
              { value: '34', label: 'Provinsi' },
              { value: '10K+', label: 'Relawan' },
              { value: '500+', label: 'Program Aktif' },
            ].map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="font-display text-2xl font-bold text-slate-900">
                  {item.value}
                </span>
                <span className="text-sm text-slate-500">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Illustration */}
        <motion.div
          className="relative flex items-center justify-center order-first lg:order-last"
          variants={fadeIn}
          initial="hidden"
          animate="show"
        >
          <div className="relative w-full max-w-md aspect-square">
            {/* Rotating dashed rings */}
            <div
              className="absolute inset-0 rounded-full border-2 border-dashed border-merah-200 animate-spin-slow"
              aria-hidden="true"
            />
            <div
              className="absolute inset-6 rounded-full border-2 border-dashed border-biru-200 animate-spin-reverse"
              aria-hidden="true"
            />

            {/* Center illustration card */}
            <div className="absolute inset-12 rounded-[2rem] bg-white shadow-card-hover border border-slate-100 flex flex-col items-center justify-center gap-4 p-8 overflow-hidden">
              <div
                className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-gold-gradient opacity-20 blur-2xl"
                aria-hidden="true"
              />
              <div className="relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-merah-500 to-merah-700 text-white shadow-glow">
                <Lightbulb size={36} strokeWidth={2} />
              </div>
              <div className="text-center">
                <p className="font-display text-xl font-bold text-slate-900">
                  Ide Jadi Aksi
                </p>
                <p className="mt-1 text-sm text-slate-500 max-w-[220px] mx-auto">
                  Kolaborasi lintas bidang untuk Indonesia yang lebih maju
                </p>
              </div>

              {/* Mini progress bars */}
              <div className="w-full space-y-2 mt-2" aria-hidden="true">
                {[
                  { width: '85%', color: 'bg-merah-500' },
                  { width: '65%', color: 'bg-biru-500' },
                  { width: '92%', color: 'bg-emas-500' },
                ].map((bar, idx) => (
                  <div
                    key={idx}
                    className="h-2 w-full rounded-full bg-slate-100 overflow-hidden"
                  >
                    <motion.div
                      className={`h-full rounded-full ${bar.color}`}
                      initial={{ width: 0 }}
                      animate={{ width: bar.width }}
                      transition={{ duration: 1.2, delay: 0.6 + idx * 0.2, ease: 'easeOut' }}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Floating chips */}
            {floatingChips.map((chip, idx) => {
              const Icon = chip.icon
              return (
                <div
                  key={idx}
                  className={`absolute ${chip.position} ${chip.delay} hidden sm:flex items-center gap-2 rounded-2xl bg-white px-4 py-3 shadow-card border border-slate-100`}
                >
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-lg ${chip.color}`}
                    aria-hidden="true"
                  >
                    <Icon size={16} strokeWidth={2.4} />
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-700 whitespace-nowrap">
                    {chip.label}
                  </span>
                </div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
