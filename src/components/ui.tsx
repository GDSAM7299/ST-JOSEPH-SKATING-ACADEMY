import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link } from './router';
import { imgSrc, type StockImage } from '../data/images';

/* ---------------- Reveal on scroll ---------------- */

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

/* ---------------- Buttons ---------------- */

type ButtonVariant = 'accent' | 'outline-light' | 'navy' | 'ghost';

const btnBase =
  'inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg px-5 py-3 text-center text-sm font-semibold uppercase tracking-wider transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 sm:px-6';

const btnVariants: Record<ButtonVariant, string> = {
  accent:
    'bg-accent-500 text-white shadow-lg shadow-accent-500/25 hover:bg-accent-600 hover:shadow-accent-500/40 hover:-translate-y-0.5',
  'outline-light':
    'border-2 border-white/70 text-white hover:bg-white hover:text-navy-900 hover:-translate-y-0.5',
  navy: 'bg-navy-900 text-white hover:bg-navy-700 hover:-translate-y-0.5',
  ghost:
    'border-2 border-navy-200 text-navy-800 hover:border-navy-900 hover:-translate-y-0.5',
};

export function ButtonLink({
  to,
  variant = 'accent',
  children,
  className = '',
}: {
  to: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link to={to} className={`${btnBase} ${btnVariants[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function ButtonAnchor({
  href,
  variant = 'accent',
  children,
  className = '',
}: {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
      className={`${btnBase} ${btnVariants[variant]} ${className}`}
    >
      {children}
    </a>
  );
}

export function SubmitButton({
  children,
  className = '',
  disabled,
}: {
  children: ReactNode;
  className?: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="submit"
      disabled={disabled}
      className={`${btnBase} bg-accent-500 text-white shadow-lg shadow-accent-500/25 hover:bg-accent-600 hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 ${className}`}
    >
      {children}
    </button>
  );
}

/* ---------------- Section heading ---------------- */

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  tone = 'light',
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  tone?: 'light' | 'dark';
}) {
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';
  return (
    <div className={`max-w-2xl ${alignCls}`}>
      {eyebrow && (
        <p
          className={`mb-3 text-xs font-bold uppercase tracking-[0.25em] ${
            tone === 'dark' ? 'text-accent-400' : 'text-accent-600'
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`text-balance font-display text-[clamp(1.625rem,1.2rem+2.2vw,2.75rem)] font-semibold uppercase leading-tight tracking-wide ${
          tone === 'dark' ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-pretty mt-4 text-sm leading-relaxed sm:text-base lg:text-lg ${
            tone === 'dark' ? 'text-navy-100/80' : 'text-navy-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

/* ---------------- Placeholder image (swap via data/images.ts) -------- */

export function PhotoFrame({
  image,
  ratio = 'aspect-[4/3]',
  sizes = '100vw',
  width = 1200,
  className = '',
  imgClassName = '',
  label,
}: {
  image: StockImage;
  ratio?: string;
  sizes?: string;
  width?: number;
  className?: string;
  imgClassName?: string;
  label?: string;
}) {
  return (
    <div className={`group relative overflow-hidden ${ratio} ${className}`}>
      <img
        src={imgSrc(image.base, width)}
        alt={image.alt}
        sizes={sizes}
        loading="lazy"
        className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${imgClassName}`}
      />
      {label && (
        <span className="pointer-events-none absolute left-4 top-4 rounded bg-navy-950/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-white backdrop-blur-sm">
          {label}
        </span>
      )}
    </div>
  );
}

/* ---------------- Misc ---------------- */

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-accent-400/40 bg-accent-500/10 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-accent-400">
      {children}
    </span>
  );
}

export function PageHero({
  image,
  eyebrow,
  title,
  description,
}: {
  image: StockImage;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <header className="relative flex min-h-[44dvh] items-end overflow-hidden bg-navy-950 pb-12 pt-28 sm:min-h-[54dvh] sm:pb-16 sm:pt-36">
      <img
        src={imgSrc(image.base, 1800)}
        alt={image.alt}
        className="absolute inset-0 block h-full w-full object-cover opacity-40"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/30" />
      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <Badge>{eyebrow}</Badge>
        <h1 className="text-balance mt-4 max-w-3xl font-display text-[clamp(1.875rem,1.25rem+3.2vw,3.75rem)] font-semibold uppercase leading-[1.1] tracking-wide text-white">
          {title}
        </h1>
        <p className="text-pretty mt-4 max-w-2xl text-sm leading-relaxed text-navy-100/85 sm:text-base lg:text-lg">
          {description}
        </p>
      </div>
    </header>
  );
}
