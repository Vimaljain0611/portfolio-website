// src/components/ui/Button.tsx
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "ghost" | "outline";
  size?: "sm" | "md";
  isLoading?: boolean;
}

export function Button({
  children,
  variant = "solid",
  size = "md",
  isLoading = false,
  className,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      disabled={disabled || isLoading}
      className={cn(
        "font-mono tracking-wide transition-all duration-200 rounded inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed",
        // Sizes
        size === "md" && "text-xs px-4 py-2",
        size === "sm" && "text-[11px] px-3 py-1.5",
        // Variants
        variant === "solid" &&
          "bg-signal text-ink hover:bg-signal/90 active:scale-95",
        variant === "ghost" &&
          "text-paper hover:text-signal hover:bg-ink-soft transition-colors",
        variant === "outline" &&
          "border border-signal/40 text-signal hover:bg-signal/10",
        className
      )}
      {...props}
    >
      {isLoading ? (
        <>
          <span className="inline-block w-3 h-3 border border-current border-t-transparent rounded-full animate-spin" />
          sending…
        </>
      ) : (
        children
      )}
    </button>
  );
}
