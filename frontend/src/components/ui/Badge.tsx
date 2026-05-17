import * as React from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "secondary" | "outline" | "success";
}

export function Badge({ className, variant = "primary", ...props }: BadgeProps) {
  const variants = {
    primary: "bg-blue-accent/10 text-blue-accent border-blue-accent/20 dark:bg-blue-accent/20 dark:text-blue-400",
    secondary: "bg-slate-500/10 text-slate-600 border-slate-500/20 dark:bg-white/10 dark:text-white dark:border-white/20",
    outline: "border-border text-slate-500 font-medium",
    success: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:bg-emerald-500/20 dark:text-emerald-400",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-lg border px-3 py-1 text-xs font-bold uppercase tracking-wider transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
