import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Formats a rupee amount in Indian digit grouping, e.g. 130000 -> "₹1,30,000" */
export function formatInr(amount: number) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

/**
 * The root layout's title template already appends "| Future Optima", so strip
 * a trailing brand suffix from data-file meta titles to avoid it appearing twice.
 */
export function withoutBrandSuffix(title: string) {
  return title.replace(/\s*[|—–-]\s*Future Optima\s*$/, "");
}
