import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

type AdminSelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  density?: "default" | "compact";
  wrapperClassName?: string;
};

export function AdminSelect({
  children,
  className = "",
  density = "default",
  wrapperClassName = "",
  ...props
}: AdminSelectProps) {
  const height = density === "compact" ? "h-11" : "h-12";

  return (
    <span className={`relative block ${height} ${wrapperClassName}`}>
      <select
        className={`block h-full w-full appearance-none rounded-xl border border-white/10 bg-white/[0.035] px-4 pr-12 text-sm text-white/70 outline-none transition focus:border-primary/55 focus:ring-4 focus:ring-primary/10 ${className}`}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute inset-y-0 right-4 my-auto size-4 text-white/45" />
    </span>
  );
}
