import { cn, getInitials } from "@/lib/utils";

export function Avatar({
  name,
  size = "md",
  className,
}: {
  name: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "w-8 h-8 text-[10px]",
    md: "w-10 h-10 text-xs",
    lg: "w-12 h-12 text-sm",
  };

  return (
    <div
      className={cn(
        "rounded-xl bg-gradient-to-br from-accent-purple/30 to-accent-blue/30 border border-white/10 flex items-center justify-center font-semibold text-white/90 shrink-0",
        sizes[size],
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
}
