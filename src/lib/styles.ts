/** Shared card style from the design system (white surface, layered border + soft shadow). */
export const cardClass = [
  "bg-white",
  "border border-border border-t-[1.5px] border-l-[1.5px] border-r-[1.5px] border-b-2",
  "rounded-card",
  "shadow-[0_16px_16px_-8px_rgba(12,12,13,0.02),0_4px_4px_-4px_rgba(12,12,13,0.05)]",
  "overflow-hidden",
].join(" ");

/** Join conditional class names. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}
