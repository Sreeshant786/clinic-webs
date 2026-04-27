import { motion } from "framer-motion";
import { contactDetails } from "../data/clinic";
import { itemVariants, sectionVariants } from "../lib/animations";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "./icons";
import { SectionHeading } from "./SectionHeading";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }} className="space-y-14">
          <SectionHeading
            eyebrow="Contact"
            title="Reach the clinic easily"
            description="Visit us, call the front desk, or use the map preview below to plan your route."
          />

          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch">
            <motion.div variants={itemVariants} className="space-y-4 rounded-[1.75rem] border border-slate-200/80 bg-white/90 p-7 shadow-[0_10px_35px_rgba(15,23,42,0.04)]">
              <ContactItem icon={MapPinIcon} label="Address" value={contactDetails.address} />
              <ContactItem icon={PhoneIcon} label="Phone" value={contactDetails.phone} href="tel:+919876543210" />
              <ContactItem icon={MailIcon} label="Email" value={contactDetails.email} href="mailto:hello@astercareclinic.com" />
              <ContactItem icon={ClockIcon} label="Hours" value={contactDetails.hours} />
            </motion.div>

            <motion.div variants={itemVariants} className="overflow-hidden rounded-[2rem] border border-slate-200/80 bg-slate-100 shadow-[0_16px_50px_rgba(15,23,42,0.06)]">
              <div className="flex h-full min-h-[360px] items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.16),_transparent_34%),linear-gradient(145deg,_#eff8ff,_#f8fbff_48%,_#dfefff)] p-8 text-center">
                <div className="max-w-sm rounded-[1.5rem] border border-white/70 bg-white/75 p-8 shadow-lg backdrop-blur">
                  <MapPinIcon className="mx-auto h-10 w-10 text-sky-600" />
                  <h3 className="mt-4 text-xl font-semibold text-slate-900">Google Map Placeholder</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    This area is reserved for an embedded Google Map in production. It helps patients quickly locate the clinic.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof MapPinIcon;
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-[1.4rem] border border-slate-100 bg-slate-50/70 p-4">
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
        <Icon className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-slate-900">{label}</p>
        {href ? (
          <a className="mt-1 block text-sm leading-7 text-slate-600 transition hover:text-sky-700" href={href}>
            {value}
          </a>
        ) : (
          <p className="mt-1 text-sm leading-7 text-slate-600">{value}</p>
        )}
      </div>
    </div>
  );
}