"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type GlassCardProps = HTMLMotionProps<"div"> & {
  hover?: boolean;
  glow?: boolean;
};

export function GlassCard({
  className,
  children,
  hover = true,
  glow = false,
  ...props
}: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "glass rounded-2xl",
        hover && "glass-hover",
        glow && "shadow-glow",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
