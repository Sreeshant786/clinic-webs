import { motion } from "framer-motion";
import { services } from "../data/clinic";
import { itemVariants, sectionVariants } from "../lib/animations";
import { ChildIcon, DiagnosticsIcon, HeartPulseIcon, ToothIcon, WomensHealthIcon } from "./icons";
import { SectionHeading } from "./SectionHeading";

const iconMap = {
  general: HeartPulseIcon,
  dental: ToothIcon,
  pediatrics: ChildIcon,
  cardiology: HeartPulseIcon,
  diagnostics: DiagnosticsIcon,
  women: WomensHealthIcon,
} as const;

export function ServicesSection() {
  return (
    <section id="services" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="space-y-14">
          <SectionHeading
            eyebrow="Services"
            title="Specialist care, without the friction"
            description="From prevention to diagnosis and follow-up, our clinic keeps essential care under one coordinated roof."
          />

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap];

              return (
                <motion.article
                  key={service.title}
                  variants={itemVariants}
                  whileHover={{ y: -6 }}
                  className="group rounded-[1.75rem] border border-slate-200/80 bg-white/90 p-7 shadow-[0_8px_30px_rgba(15,23,42,0.04)] backdrop-blur transition duration-300 hover:border-sky-200 hover:shadow-[0_18px_45px_rgba(59,130,246,0.12)]"
                >
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 transition group-hover:bg-sky-600 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
                </motion.article>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}