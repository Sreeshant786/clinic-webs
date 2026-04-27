import { motion } from "framer-motion";
import { clinicStory } from "../data/clinic";
import { itemVariants, sectionVariants } from "../lib/animations";
import { SectionHeading } from "./SectionHeading";

export function AboutSection() {
  return (
    <section id="about" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="About"
              title="Care that feels personal, even when the clinic is busy"
              description={clinicStory.intro}
            />
          </div>

          <motion.div variants={itemVariants} className="grid gap-5 sm:grid-cols-2">
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-white/90 p-7 shadow-[0_10px_35px_rgba(15,23,42,0.04)]">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Mission</p>
              <p className="mt-4 text-base leading-8 text-slate-600">{clinicStory.mission}</p>
            </div>
            <div className="rounded-[1.75rem] border border-slate-200/80 bg-white/90 p-7 shadow-[0_10px_35px_rgba(15,23,42,0.04)]">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-sky-600">Vision</p>
              <p className="mt-4 text-base leading-8 text-slate-600">{clinicStory.vision}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}