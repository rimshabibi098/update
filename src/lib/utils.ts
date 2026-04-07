import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * cn (Class Name) Helper:
 * Ye function Tailwind classes ko merge karta hai aur conflicts ko handle karta hai.
 * Maslan: Agar aapne 'p-4' diya hai aur prop se 'p-6' aa raha hai, toh ye automatically 'p-6' ko priority dega.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * formatCurrency:
 * Coffee ki prices ko standard USD format mein convert karne ke liye.
 */
export function formatCurrency(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(price);
}

/**
 * formatDate:
 * Reviews ya Orders ki dates ko "March 15, 2024" jaisa readable banane ke liye.
 */
export function formatDate(dateString: string) {
  return new Date(dateString).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * slugify:
 * Product names ko URL-friendly banane ke liye (e.g. "Golden Espresso" -> "golden-espresso")
 */
export function slugify(text: string) {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")     // Spaces ko hyphens se badalna
    .replace(/[^\w-]+/g, "")  // Non-word characters hatana
    .replace(/--+/g, "-");    // Multiple hyphens ko single karna
}