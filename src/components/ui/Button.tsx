import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-full font-display font-medium transition-transform active:scale-95 disabled:opacity-50 disabled:pointer-events-none";

    const variants = {
      primary: "bg-[var(--color-wow-teal)] text-white hover:bg-[#0c7a80] shadow-md",
      secondary: "bg-[var(--color-wow-yellow)] text-[#0f172a] hover:bg-[#e6ad00] shadow-md",
      outline: "border-2 border-[var(--color-wow-teal)] text-[var(--color-wow-teal)] hover:bg-[var(--color-wow-teal)] hover:text-white",
      ghost: "hover:bg-gray-100 text-gray-700",
      danger: "bg-[var(--color-wow-red)] text-white hover:bg-[#c9323d] shadow-md",
    };

    const sizes = {
      sm: "h-9 px-4 text-sm",
      md: "h-11 px-6 text-base",
      lg: "h-14 px-8 text-lg",
    };

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
