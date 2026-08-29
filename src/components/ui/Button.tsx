import Link from "next/link";
import type {
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "accent" | "outline";
  className?: string;
  onClick?: () => void;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  ariaLabel?: string;
}

export function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
  type = "button",
  ariaLabel,
}: ButtonProps) {
  const baseStyles =
    "group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold transition-all duration-300 ease-out hover:-translate-y-1 active:translate-y-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--az-blue)] focus-visible:ring-offset-2";

  const variants = {
    primary:
      "bg-[var(--az-navy)] text-white shadow-[0_8px_24px_rgba(0,27,68,0.12)] hover:bg-[var(--az-blue)] hover:shadow-[0_14px_35px_rgba(0,27,68,0.20)]",

    accent:
      "bg-[var(--az-yellow)] text-[var(--az-navy)] shadow-[0_8px_24px_rgba(245,184,0,0.16)] hover:shadow-[0_14px_35px_rgba(245,184,0,0.30)]",

    outline:
      "border border-[var(--border-blue)] bg-transparent text-[var(--az-navy)] hover:border-[var(--az-blue)] hover:bg-[var(--background-blue)] hover:shadow-[0_10px_25px_rgba(0,27,68,0.08)]",
  };

  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  const content = (
    <>
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>

      {/* Subtle hover shine */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
      />
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        aria-label={ariaLabel}
        className={styles}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      aria-label={ariaLabel}
      className={styles}
    >
      {content}
    </button>
  );
}