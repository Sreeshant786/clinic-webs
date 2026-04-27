import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function BaseIcon({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
      {children}
    </svg>
  );
}

export function ClinicMark(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v10" />
      <path d="M7 12h10" />
      <path d="M9 17c1-2 2-3 3-3s2 1 3 3" />
    </BaseIcon>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </BaseIcon>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </BaseIcon>
  );
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 12h13" />
      <path d="m12 5 7 7-7 7" />
    </BaseIcon>
  );
}

export function HeartPulseIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M4.5 12.5h4l2-4 2.5 8 1.5-4h4" />
      <path d="M6.5 20C3.5 17.5 2 14.5 2 11.7 2 8.2 4.6 6 7.5 6c1.7 0 3.1.8 4.5 2.4C13.4 6.8 14.8 6 16.5 6 19.4 6 22 8.2 22 11.7c0 2.8-1.5 5.8-4.5 8.3L12 22l-5.5-2Z" />
    </BaseIcon>
  );
}

export function ToothIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M8 4c1.5-1 6.5-1 8 0 1.9 1.3 2.5 4 1.5 7-1.1 3.5-2.2 9-3.5 9-1 0-1.2-2-2-2s-1 2-2 2c-1.3 0-2.4-5.5-3.5-9-1-3-.4-5.7 1.5-7Z" />
    </BaseIcon>
  );
}

export function ChildIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="7" r="2.2" />
      <path d="M8 21c0-4 1.8-7 4-7s4 3 4 7" />
      <path d="M10 12l-2 3" />
      <path d="M14 12l2 3" />
    </BaseIcon>
  );
}

export function DiagnosticsIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 20h14" />
      <path d="M7 20V9l5-5 5 5v11" />
      <path d="M9 13h6" />
      <path d="M9 16h3" />
    </BaseIcon>
  );
}

export function WomensHealthIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="10" r="5" />
      <path d="M12 15v6" />
      <path d="M9.5 18h5" />
    </BaseIcon>
  );
}

export function MapPinIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M12 21s6-5 6-11a6 6 0 1 0-12 0c0 6 6 11 6 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </BaseIcon>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M5 4h4l2 5-2.5 1.8a16 16 0 0 0 5.7 5.7L16 14l5 2v4c0 1.1-.9 2-2 2C10.4 22 2 13.6 2 3c0-1.1.9-2 2-2h1Z" />
    </BaseIcon>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </BaseIcon>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </BaseIcon>
  );
}

export function QuoteIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M10 11c0-2.5 1.5-4.5 4-5" />
      <path d="M4 11c0-2.5 1.5-4.5 4-5" />
      <path d="M10 16c0-2.5 1.5-4.5 4-5" />
      <path d="M4 16c0-2.5 1.5-4.5 4-5" />
    </BaseIcon>
  );
}

export function StarIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="m12 2 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 16.8 6.2 20l1.1-6.5L2.6 8.8l6.5-.9L12 2Z" />
    </BaseIcon>
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M14 3h3v4h-3c-.6 0-1 .4-1 1v3h4l-1 4h-3v9h-4v-9H6v-4h3V8c0-2.8 2.2-5 5-5Z" />
    </BaseIcon>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1" fill="currentColor" stroke="none" />
    </BaseIcon>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <BaseIcon {...props}>
      <path d="M6 9v10" />
      <path d="M6 6v.2" />
      <path d="M10 19V9" />
      <path d="M10 13c0-2.2 1.2-4 3.4-4 2 0 2.6 1.4 2.6 4v6" />
    </BaseIcon>
  );
}