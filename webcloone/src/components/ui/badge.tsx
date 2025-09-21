import type { PropsWithChildren } from "react";

type BadgeProps = PropsWithChildren<{
  tone?: "neutral" | "success" | "warning";
  className?: string;
}>;

export function Badge({ children, tone = "neutral", className = "" }: BadgeProps) {
  const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
    neutral: "bg-black/5 text-black/80",
    success: "bg-green-100 text-green-800",
    warning: "bg-orange-100 text-orange-800",
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${tones[tone]} ${className}`}>
      {children}
    </span>
  );
}


