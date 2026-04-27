import { motion } from "framer-motion";
import { testimonials } from "../data/clinic";
import { itemVariants, sectionVariants } from "../lib/animations";
import { QuoteIcon, StarIcon } from "./icons";
import { SectionHeading } from "./SectionHeading";

export function TestimonialsSection() {
  return (
    <section className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="space-y-14">
          <SectionHeading
            eyebrow="Testimonials"
            title="Patients value the calm, clear experience"
            description="From booking to follow-up, we focus on making healthcare feel simple, reassuring, and reliable."
          />

          <div className="grid gap-5 lg:grid-cols-2">
            {testimonials.map((testimonial) => (
              <motion.article
                key={testimonial.name}
                variants={itemVariants}
                whileHover={{ y: -5 }}
                className="rounded-[1.75rem] border border-slate-200/80 bg-white/90 p-7 shadow-[0_10px_35px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-center justify-between gap-4">
                  <QuoteIcon className="h-6 w-6 text-sky-600" />
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <StarIcon key={index} className="h-4 w-4" />
                    ))}
                  </div>
                </div>
                <p className="mt-6 text-base leading-8 text-slate-600">{testimonial.quote}</p>
                <div className="mt-6 border-t border-slate-100 pt-5">
                  <h3 className="text-sm font-semibold text-slate-900">{testimonial.name}</h3>
                  <p className="text-sm text-slate-500">{testimonial.role}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}