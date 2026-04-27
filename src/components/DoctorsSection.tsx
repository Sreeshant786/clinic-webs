import { motion } from "framer-motion";
import { doctors } from "../data/clinic";
import { itemVariants, sectionVariants } from "../lib/animations";
import { SectionHeading } from "./SectionHeading";

export function DoctorsSection() {
  return (
    <section id="doctors" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="space-y-14">
          <SectionHeading
            eyebrow="Doctors"
            title="Experienced specialists you can trust"
            description="Meet the clinicians who combine advanced knowledge with calm, patient-first care."
          />

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {doctors.map((doctor) => (
              <motion.article
                key={doctor.name}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                className="overflow-hidden rounded-[1.9rem] border border-slate-200/80 bg-white shadow-[0_10px_35px_rgba(15,23,42,0.05)] transition duration-300 hover:shadow-[0_22px_50px_rgba(59,130,246,0.12)]"
              >
                <img src={doctor.image} alt={doctor.name} className="h-72 w-full object-cover" loading="lazy" />
                <div className="space-y-3 p-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{doctor.name}</h3>
                    <p className="mt-1 text-sm font-medium text-sky-700">{doctor.specialization}</p>
                  </div>
                  <p className="text-sm leading-7 text-slate-600">{doctor.experience}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}