import { cn } from "@/lib/utils";

type BadgeVariant = "default" | "success" | "warning" | "danger" | "info" | "purple";

const variants: Record<BadgeVariant, string> = {
  default: "bg-white/5 text-white/70 border-white/10",
  success: "bg-accent-green/10 text-accent-green border-accent-green/30",
  warning: "bg-accent-warning/10 text-accent-warning border-accent-warning/30",
  danger: "bg-accent-red/10 text-accent-red border-accent-red/30",
  info: "bg-accent-cyan/10 text-accent-cyan border-accent-cyan/30",
  purple: "bg-accent-purple/10 text-accent-purple border-accent-purple/30",
};

export function Badge({
  children,
  variant = "default",
  className,
}: {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider rounded-full border",
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
