import { motion } from 'framer-motion'
import IconBadge from '../ui/IconBadge'
import SectionHeading from '../ui/SectionHeading'
import { coreValues } from '../../data/values'
import {
  fadeUp,
  scaleIn,
  staggerContainer,
  viewportOnce,
} from '../../lib/animations'

/**
 * About
 * "Tentang Kami" section: mission statement plus three core value cards.
 */
export default function About() {
  return (
    <section
      id="tentang"
      className="section-padding bg-white relative"
      aria-labelledby="tentang-heading"
    >
      <div className="container-custom flex flex-col items-center gap-16">
        <SectionHeading
          eyebrow="Tentang Kami"
          title="Membangun Indonesia"
          highlight="Melalui Karya"
          description="Kami percaya bahwa setiap anak muda Indonesia memiliki potensi untuk
            menciptakan perubahan. Dengan menyatukan semangat, ide, dan
            tindakan nyata, kami membangun ekosistem kontribusi yang
            berkelanjutan—dari kelas, garasi, hingga komunitas di seluruh
            negeri—demi mempercepat kemajuan bangsa."
        />

        {/* Value cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {coreValues.map((value) => (
            <motion.article
              key={value.id}
              variants={scaleIn}
              className="group card-surface p-8 flex flex-col items-start gap-5 hover:-translate-y-2 hover:shadow-card-hover hover:border-transparent"
            >
              <IconBadge icon={value.icon} color={value.accent} size="lg" />
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                {value.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">
                {value.description}
              </p>
              <span
                className={`mt-auto h-1 w-12 rounded-full transition-all duration-300 group-hover:w-20 ${
                  value.accent === 'merah'
                    ? 'bg-merah-500'
                    : value.accent === 'biru'
                    ? 'bg-biru-500'
                    : 'bg-emas-500'
                }`}
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </motion.div>

        {/* Highlighted mission strip */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="w-full rounded-3xl bg-gradient-to-r from-slate-50 via-white to-slate-50 border border-slate-100 p-8 sm:p-10 flex flex-col md:flex-row items-center gap-8 text-center md:text-left"
        >
          <div className="flex-1">
            <p className="font-display text-2xl sm:text-3xl font-bold text-slate-900 text-balance">
              "Kemajuan bangsa dimulai dari{' '}
              <span className="gradient-text">karya kecil</span> yang
              dilakukan dengan konsisten."
            </p>
            <p className="mt-3 text-sm sm:text-base text-slate-500">
              Filosofi kami dalam menggerakkan ribuan relawan muda di seluruh
              Indonesia.
            </p>
          </div>
          <div
            className="flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 items-center justify-center rounded-full shadow-glow overflow-hidden"
            aria-hidden="true"
          >
            <svg viewBox="0 0 120 120" className="w-full h-full">
              <rect x="0" y="0" width="120" height="60" fill="#dc2626" />
              <rect x="0" y="60" width="120" height="60" fill="#ffffff" />
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
