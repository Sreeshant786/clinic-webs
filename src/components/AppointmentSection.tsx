import { type FormEvent, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { departments } from "../data/clinic";
import { itemVariants, sectionVariants } from "../lib/animations";
import { SectionHeading } from "./SectionHeading";

interface AppointmentFormState {
  name: string;
  phone: string;
  date: string;
  department: string;
}

const initialState: AppointmentFormState = {
  name: "",
  phone: "",
  date: "",
  department: "",
};

export function AppointmentSection() {
  const [form, setForm] = useState(initialState);
  const [errors, setErrors] = useState<Partial<Record<keyof AppointmentFormState, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const resetTimer = useRef<number | null>(null);

  const today = useMemo(() => {
    const now = new Date();
    const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);

    return localDate.toISOString().split("T")[0];
  }, []);

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const validate = () => {
    const nextErrors: Partial<Record<keyof AppointmentFormState, string>> = {};
    const trimmedName = form.name.trim();
    const digits = form.phone.replace(/\D/g, "");

    if (trimmedName.length < 2) nextErrors.name = "Please enter your full name.";
    if (digits.length < 10) nextErrors.phone = "Enter a valid phone number.";
    if (!form.date) nextErrors.date = "Choose a preferred date.";
    if (form.date && form.date < today) nextErrors.date = "Date cannot be in the past.";
    if (!form.department) nextErrors.department = "Select a department.";

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validate()) return;

    setSubmitted(true);
    setErrors({});
    setForm(initialState);

    if (resetTimer.current) {
      window.clearTimeout(resetTimer.current);
    }

    resetTimer.current = window.setTimeout(() => {
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section id="appointment" className="py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div variants={sectionVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div className="space-y-6">
            <SectionHeading
              eyebrow="Appointment"
              title="Book a visit in just a few steps"
              description="Submit your details and our front desk will help confirm the right specialist and time slot."
            />
            <motion.div variants={itemVariants} className="rounded-[1.75rem] border border-sky-100 bg-sky-50/70 p-6 text-sm leading-7 text-slate-600 shadow-sm">
              <p className="font-semibold text-slate-900">What happens next</p>
              <p className="mt-2">
                We will review your request, confirm availability, and share the quickest suitable consultation option.
              </p>
            </motion.div>
          </div>

          <motion.form
            variants={itemVariants}
            onSubmit={handleSubmit}
            className="rounded-[2rem] border border-slate-200/80 bg-white/95 p-6 shadow-[0_16px_50px_rgba(15,23,42,0.06)] backdrop-blur sm:p-8"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Name" error={errors.name}>
                <input
                  type="text"
                  value={form.name}
                  onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
                  placeholder="Your full name"
                />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
                  placeholder="Mobile number"
                />
              </Field>
              <Field label="Preferred Date" error={errors.date}>
                <input
                  type="date"
                  min={today}
                  value={form.date}
                  onChange={(event) => setForm((current) => ({ ...current, date: event.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
                />
              </Field>
              <Field label="Department" error={errors.department}>
                <select
                  value={form.department}
                  onChange={(event) => setForm((current) => ({ ...current, department: event.target.value }))}
                  className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-900 outline-none transition focus:border-sky-300 focus:ring-4 focus:ring-sky-100"
                >
                  <option value="">Select department</option>
                  {departments.map((department) => (
                    <option key={department} value={department}>
                      {department}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            {submitted ? (
              <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                Thank you. Your request has been received and our team will contact you shortly.
              </div>
            ) : null}

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-sky-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-0.5 hover:bg-sky-500"
            >
              Submit Appointment Request
            </button>
          </motion.form>
        </motion.div>
      </div>
    </section>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm font-medium text-slate-700">{label}</span>
      {children}
      {error ? <span className="block text-sm text-rose-600">{error}</span> : null}
    </label>
  );
}