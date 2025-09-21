import type { ButtonHTMLAttributes, PropsWithChildren } from "react";

type Variant = "primary" | "secondary" | "ghost";

type ButtonProps = PropsWithChildren<
  ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: Variant;
  }
>;

const base = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";

export function Button({ children, className = "", variant = "primary", ...props }: ButtonProps) {
  const variants: Record<Variant, string> = {
    primary: "bg-black text-white hover:bg-black/85 focus-visible:ring-black",
    secondary: "border bg-white hover:bg-black/5 focus-visible:ring-black",
    ghost: "hover:bg-black/5",
  };

  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}


