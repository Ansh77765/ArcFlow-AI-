"use client";

import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "success";
type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-accent-purple to-accent-blue text-white shadow-glow hover:shadow-glow-blue hover:scale-[1.02] active:scale-[0.98]",
  secondary:
    "glass text-white/80 hover:text-white hover:bg-white/[0.08] hover:scale-[1.02] active:scale-[0.98]",
  ghost:
    "text-white/60 hover:text-white hover:bg-white/[0.05] hover:scale-[1.02] active:scale-[0.98]",
  danger:
    "bg-accent-red/10 text-accent-red border border-accent-red/30 hover:bg-accent-red/20",
  success:
    "bg-accent-green/10 text-accent-green border border-accent-green/30 hover:bg-accent-green/20",
};

const sizes: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs rounded-xl",
  md: "px-4 py-2.5 text-sm rounded-xl",
  lg: "px-6 py-3 text-sm rounded-2xl",
};

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  glow?: boolean;
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  loading,
  glow,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100",
        variants[variant],
        sizes[size],
        glow && variant === "primary" && "animate-glow-pulse",
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  );
}
