import { motion } from 'framer-motion'
import * as Icons from 'lucide-react'
import { useCounter } from '../../hooks/useCounter'
import { fadeUp } from '../../lib/animations'

/**
 * StatCard
 * Displays a single statistic with an animated count-up effect that
 * triggers once the card scrolls into the viewport.
 */
export default function StatCard({ icon, value, suffix, label }) {
  const LucideIcon = Icons[icon] || Icons.Star
  const { ref, display } = useCounter(value, { duration: 2.2 })

  return (
    <motion.div
      ref={ref}
      variants={fadeUp}
      className="group relative flex flex-col items-center gap-3 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm p-7 sm:p-8 text-center transition-all duration-300 hover:bg-white/10 hover:-translate-y-1"
    >
      <div
        className="flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-2xl bg-white/10 text-emas-300 transition-transform duration-300 group-hover:scale-110"
        aria-hidden="true"
      >
        <LucideIcon size={24} strokeWidth={2.2} />
      </div>
      <p className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tabular-nums">
        {display}
        <span className="text-emas-300">{suffix}</span>
      </p>
      <p className="text-sm sm:text-base text-slate-300 font-medium">
        {label}
      </p>
    </motion.div>
  )
}
