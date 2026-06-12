import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import IconBadge from '../ui/IconBadge'
import SectionHeading from '../ui/SectionHeading'
import { focusPrograms } from '../../data/programs'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations'

const accentByIndex = ['merah', 'biru', 'emas', 'merah']

/**
 * Programs
 * "Fokus Kontribusi" — 4-column responsive grid of program areas.
 */
export default function Programs() {
  return (
    <section
      id="program"
      className="section-padding bg-slate-50 relative overflow-hidden"
      aria-labelledby="program-heading"
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 h-px w-2/3 bg-gradient-to-r from-transparent via-slate-200 to-transparent"
        aria-hidden="true"
      />

      <div className="container-custom flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="Fokus Kontribusi"
          title="Empat Pilar"
          highlight="Perubahan"
          description="Kami fokus pada bidang-bidang strategis yang menjadi fondasi
            kemajuan bangsa—mulai dari pendidikan, teknologi, lingkungan,
            hingga kewirausahaan."
        />

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full"
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {focusPrograms.map((program, idx) => {
            const accent = accentByIndex[idx % accentByIndex.length]
            return (
              <motion.article
                key={program.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col gap-5 rounded-3xl bg-white border border-slate-100 p-7 shadow-card transition-all duration-300 hover:shadow-card-hover hover:border-transparent overflow-hidden"
              >
                {/* Decorative corner glow on hover */}
                <span
                  className={`pointer-events-none absolute -top-12 -right-12 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30 ${
                    accent === 'merah'
                      ? 'bg-merah-400'
                      : accent === 'biru'
                      ? 'bg-biru-400'
                      : 'bg-emas-400'
                  }`}
                  aria-hidden="true"
                />

                <div className="flex items-start justify-between">
                  <IconBadge icon={program.icon} color={accent} />
                  <ArrowUpRight
                    size={20}
                    className="text-slate-300 transition-all duration-300 group-hover:text-merah-600 group-hover:translate-x-1 group-hover:-translate-y-1"
                    aria-hidden="true"
                  />
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mb-2">
                    {program.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {program.description}
                  </p>
                </div>
              </motion.article>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
