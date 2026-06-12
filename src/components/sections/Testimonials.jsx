import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading'
import { testimonials } from '../../data/testimonials'
import { fadeUp, staggerContainer, viewportOnce } from '../../lib/animations'

const avatarColor = {
  merah: 'bg-merah-100 text-merah-700',
  biru: 'bg-biru-100 text-biru-700',
  emas: 'bg-emas-100 text-emas-700',
}

const accentBar = {
  merah: 'bg-merah-500',
  biru: 'bg-biru-500',
  emas: 'bg-emas-500',
}

/**
 * Testimonials
 * "Testimoni" section showing three cards with profile images,
 * name, role, and a short inspirational quote.
 */
export default function Testimonials() {
  return (
    <section
      id="testimoni"
      className="section-padding bg-white relative"
      aria-labelledby="testimoni-heading"
    >
      <div className="container-custom flex flex-col items-center gap-14">
        <SectionHeading
          eyebrow="Testimoni"
          title="Cerita dari"
          highlight="Para Pejuang Karya"
          description="Kisah nyata dari relawan dan mitra yang telah merasakan dampak
            positif dari gerakan ini bagi diri mereka dan komunitas
            sekitarnya."
        />

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full"
          variants={staggerContainer(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {testimonials.map((testimonial) => (
            <motion.figure
              key={testimonial.id}
              variants={fadeUp}
              className="group relative flex flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-8 shadow-card-testimonial transition-all duration-300 hover:-translate-y-2 hover:shadow-card-hover"
            >
              <div
                className={`absolute top-0 left-8 -translate-y-1/2 h-10 w-10 rounded-full flex items-center justify-center shadow-md ${accentBar[testimonial.color]} text-white`}
                aria-hidden="true"
              >
                <Quote size={18} fill="currentColor" />
              </div>

              <div className="flex items-center gap-1 text-emas-500 mt-2" aria-label="Rating 5 dari 5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star key={idx} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              <blockquote className="text-slate-600 leading-relaxed flex-1">
                "{testimonial.quote}"
              </blockquote>

              <figcaption className="flex items-center gap-4 pt-4 border-t border-slate-100">
                {testimonial.image ? (
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="h-12 w-12 rounded-full object-cover shrink-0 ring-2 ring-merah-200"
                  />
                ) : (
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-full font-display font-bold text-base shrink-0 ${avatarColor[testimonial.color]}`}
                    aria-hidden="true"
                  >
                    {testimonial.initials}
                  </div>
                )}
                <div>
                  <p className="font-semibold text-slate-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
