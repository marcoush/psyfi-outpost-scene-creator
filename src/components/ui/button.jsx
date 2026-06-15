import { cn } from "@/lib/utils.js";

export function Button({ className, variant = "default", ...props }) {
  const base =
    "px-4 py-2 rounded-xl text-sm font-medium transition border";

  const variants = {
    default: "bg-emerald-500 text-black border-emerald-400",
    secondary: "bg-neutral-900 text-white border-neutral-700",
  };

  return (
    <button
      className={cn(base, variants[variant], className)}
      {...props}
    />
  );
}