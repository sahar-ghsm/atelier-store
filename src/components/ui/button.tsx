import Link from "next/link";
import type { ComponentProps } from "react";

export type ButtonVariant = "solid" | "outline" | "light";

const base =
  "label inline-flex h-12 items-center justify-center px-8 font-medium transition-colors duration-200 disabled:pointer-events-none disabled:opacity-40";

const variants: Record<ButtonVariant, string> = {
  solid: "bg-ink text-paper border border-ink hover:bg-paper hover:text-ink",
  outline: "border border-ink text-ink hover:bg-ink hover:text-paper",
  light: "bg-paper text-ink border border-paper hover:bg-transparent hover:text-paper",
};

export function buttonClasses(variant: ButtonVariant = "solid", className = "") {
  return `${base} ${variants[variant]} ${className}`.trim();
}

export function ButtonLink({
  variant = "solid",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonVariant }) {
  return <Link className={buttonClasses(variant, className)} {...props} />;
}

export function Button({
  variant = "solid",
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return (
    <button type={type} className={buttonClasses(variant, className)} {...props} />
  );
}
