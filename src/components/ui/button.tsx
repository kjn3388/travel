import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-gradient-to-br from-[var(--tv-accent-mid)] to-[var(--tv-accent)] text-white shadow-[var(--tv-shadow)] hover:shadow-[var(--tv-shadow-hover)] hover:brightness-[1.03] active:scale-[0.98] focus-visible:ring-[var(--tv-accent)]",
  secondary:
    "border border-[var(--tv-border)] bg-[var(--tv-surface)]/95 text-[var(--tv-ink)] shadow-sm hover:border-[color-mix(in_srgb,var(--tv-teal)_28%,var(--tv-border))] hover:bg-white hover:shadow-[var(--tv-shadow)] active:scale-[0.98] focus-visible:ring-[var(--tv-teal)]",
  ghost:
    "text-[var(--tv-muted)] hover:bg-[var(--tv-card)]/80 hover:text-[var(--tv-ink)] active:scale-[0.98] focus-visible:ring-[var(--tv-teal)]",
};

function classNames(...c: (string | false | undefined)[]) {
  return c.filter(Boolean).join(" ");
}

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--tv-bg)] disabled:pointer-events-none disabled:opacity-45";

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return (
    <button type="button" className={classNames(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}) {
  return (
    <Link href={href} className={classNames(base, variants[variant], className)}>
      {children}
    </Link>
  );
}
