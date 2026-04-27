import { motion } from "framer-motion";
import { imageVariants, itemVariants, sectionVariants } from "../lib/animations";
import { ArrowRightIcon } from "./icons";

export function HeroSection() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
        <motion.div variants={sectionVariants} initial="hidden" animate="visible" className="relative z-10 max-w-2xl space-y-8">
          <motion.p variants={itemVariants} className="inline-flex rounded-full border border-sky-200 bg-white/70 px-4 py-2 text-sm font-semibold text-sky-700 shadow-sm backdrop-blur">
            Aster Care Clinic
          </motion.p>
          <motion.div variants={itemVariants} className="space-y-5">
            <h1 className="text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl lg:text-7xl">
              Your Health, Our Priority
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
              Multi-speciality healthcare delivered with clarity, empathy, and modern clinical care for every stage of life.
            </p>
          </motion.div>
          <motion.div variants={itemVariants} className="flex flex-col gap-4 sm:flex-row">
            <a
              href="#appointment"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-sky-500"
            >
              Book Appointment
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a
              href="tel:+919876543210"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white/80 px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-sky-200 hover:text-sky-700"
            >
              Call Now
            </a>
          </motion.div>
        </motion.div>

        <motion.div variants={imageVariants} initial="hidden" animate="visible" className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.20),_transparent_48%),radial-gradient(circle_at_bottom,_rgba(37,99,235,0.12),_transparent_42%)] blur-2xl" />
          <img
            src="/images/hero-clinic.jpg"
            alt="Bright modern clinic interior"
            className="h-[420px] w-full rounded-[2rem] object-cover shadow-[0_30px_80px_rgba(15,23,42,0.16)] ring-1 ring-white/70 sm:h-[540px] lg:h-[640px]"
          />
        </motion.div>
      </div>
    </section>
  );
}