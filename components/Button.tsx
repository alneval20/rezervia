import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx } from "clsx";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "dark" | "light" | "accent" | "ghost";
};

const styles = {
  dark: "bg-ink text-white shadow-[0_18px_40px_rgba(11,31,58,0.28)] hover:-translate-y-0.5 hover:bg-clay hover:shadow-[0_28px_64px_rgba(11,31,58,0.4)]",
  light: "border border-linen/80 bg-white text-ink shadow-soft hover:-translate-y-0.5 hover:border-linen/60 hover:bg-pearl hover:shadow-premium",
  accent: "bg-clay text-white shadow-[0_18px_42px_rgba(11,31,58,0.32)] ring-1 ring-linen/25 hover:-translate-y-0.5 hover:bg-sage hover:shadow-[0_28px_64px_rgba(11,31,58,0.42)] hover:ring-linen/60",
  ghost: "bg-transparent text-ink hover:bg-pearl"
};

export function Button({
  children,
  className,
  variant = "dark",
  ...props
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black transition duration-300 disabled:cursor-not-allowed disabled:opacity-50",
        styles[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function ButtonLink({
  href,
  children,
  className,
  variant = "dark"
}: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: ButtonProps["variant"];
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-black transition duration-300",
        styles[variant],
        className
      )}
    >
      {children}
    </Link>
  );
}
