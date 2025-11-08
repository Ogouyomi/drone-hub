import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatPrice(amount: number, currencyCode: string = "eur"): string {
  const formatter = new Intl.NumberFormat(currencyCode === "eur" ? "fr-FR" : "en-US", {
    style: "currency",
    currency: currencyCode.toUpperCase(),
    minimumFractionDigits: 0,
  })
  
  return formatter.format(amount / 100)
}

export function calculateRentalDays(startDate: Date, endDate: Date): number {
  const diffTime = Math.abs(endDate.getTime() - startDate.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays || 1 // Minimum 1 jour
}

export function calculateRentalPrice(dailyRate: number, days: number): number {
  return dailyRate * days
}
