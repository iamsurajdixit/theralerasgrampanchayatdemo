import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils/cn";

type Variant = "primary" | "gradient" | "secondary" | "outline" | "ghost" | "danger" | "onDeep";
type Size = "sm" | "md" | "lg";

const base =
  "inline-flex select-none items-center justify-center gap-2 rounded-[var(--radius-control)] font-semibold leading-snug transition-[background-color,border-color,color,box-shadow,transform] duration-200 ease-out active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 [&_svg]:shrink-0";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-on-primary shadow-[0_1px_2px_rgb(0_0_0/0.12)] hover:bg-primary-hover",
  /** Indigo → violet fill for the most important calls to action. */
  gradient: "gradient-primary text-on-primary shadow-[0_4px_14px_-4px_rgb(81_70_165/0.55)] hover:shadow-[0_6px_18px_-4px_rgb(81_70_165/0.6)]",
  secondary: "border border-brand-200 bg-brand-50 text-brand-800 hover:border-brand-300 hover:bg-brand-100",
  outline: "border border-line-strong bg-card text-ink hover:border-brand-300 hover:bg-brand-50 hover:text-brand-800",
  ghost: "text-brand-700 hover:bg-brand-50 hover:text-brand-800",
  danger: "bg-danger-solid text-white hover:brightness-95",
  /** Light button for use on the deep green band. */
  onDeep: "bg-white text-[#332b6e] shadow-sm hover:bg-[#f1effa]",
};

/** Every size keeps at least a 44px touch target. */
const sizes: Record<Size, string> = {
  sm: "min-h-11 px-3.5 text-[0.95rem]",
  md: "min-h-12 px-5 text-base",
  lg: "min-h-14 px-6 text-lg",
};

export function buttonClasses({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant; size?: Size };

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClasses({ variant, size, className })} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={buttonClasses({ variant, size, className })} {...props} />;
}
