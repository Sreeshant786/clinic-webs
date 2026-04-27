import { motion } from "framer-motion";
import { itemVariants } from "../lib/animations";
import { cn } from "../utils/cn";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({ eyebrow, title, description, align = "left", className }: SectionHeadingProps) {
  return (
    <motion.div
      variants={itemVariants}
      className={cn("max-w-2xl space-y-4", align === "center" && "mx-auto text-center", className)}
    >
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-sky-600">{eyebrow}</p>
      <div className="space-y-3">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
        <p className="text-base leading-7 text-slate-600 sm:text-lg">{description}</p>
      </div>
    </motion.div>
  );
}