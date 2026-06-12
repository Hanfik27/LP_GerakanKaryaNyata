import { motion } from 'framer-motion'
import { fadeUp, viewportOnce } from '../../lib/animations'

/**
 * SectionHeading
 * Reusable eyebrow + title + description block used at the top of sections.
 */
export default function SectionHeading({
  eyebrow,
  title,
  highlight,
  description,
  align = 'center',
}) {
  const alignment =
    align === 'left' ? 'items-start text-left' : 'items-center text-center'

  return (
    <motion.div
      className={`flex flex-col gap-4 ${alignment}`}
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 text-balance max-w-3xl">
        {title}{' '}
        {highlight && <span className="gradient-text">{highlight}</span>}
      </h2>
      {description && (
        <p className="max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed text-balance">
          {description}
        </p>
      )}
    </motion.div>
  )
}
