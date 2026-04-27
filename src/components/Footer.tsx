import { ArrowRightIcon, ClinicMark, FacebookIcon, InstagramIcon, LinkedInIcon } from "./icons";
import { navLinks, socialLinks } from "../data/clinic";

const iconMap = {
  facebook: FacebookIcon,
  instagram: InstagramIcon,
  linkedin: LinkedInIcon,
} as const;

export function Footer() {
  return (
    <footer className="border-t border-slate-200/80 bg-white/80 py-12 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-4">
            <a href="#home" className="inline-flex items-center gap-3 text-slate-900">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-200/70">
                <ClinicMark className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-lg font-semibold tracking-tight">Aster Care Clinic</span>
                <span className="block text-xs text-slate-500">Multi-speciality healthcare</span>
              </span>
            </a>
            <p className="text-sm leading-7 text-slate-600">
              Modern, coordinated healthcare designed to keep visits simple, calm, and trustworthy.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Quick Links</p>
              <div className="mt-4 flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a key={link.label} href={link.href} className="text-sm text-slate-600 transition hover:text-sky-600">
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Social</p>
              <div className="mt-4 flex items-center gap-3">
                {socialLinks.map((social) => {
                  const Icon = iconMap[social.icon as keyof typeof iconMap];

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={social.label}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition hover:border-sky-200 hover:text-sky-600"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
                  );
                })}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">Action</p>
              <a
                href="#appointment"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-sky-500"
              >
                Book Appointment
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-slate-200/80 pt-6 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <p>Copyright 2026 Aster Care Clinic. All rights reserved.</p>
          <p>Designed for a clean, patient-first digital experience.</p>
        </div>
      </div>
    </footer>
  );
}