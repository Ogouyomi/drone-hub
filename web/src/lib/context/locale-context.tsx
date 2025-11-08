"use client"

import React, { createContext, useContext, useState, useEffect } from "react"

export type Locale = "en" | "fr"
export type Currency = "usd" | "eur"

interface LocaleContextType {
  locale: Locale
  currency: Currency
  setLocale: (locale: Locale) => void
  setCurrency: (currency: Currency) => void
  t: (key: string) => string
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined)

const translations: Record<Locale, Record<string, string>> = {
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.products": "Products",
    "nav.cart": "Cart",
    
    // Common
    "common.loading": "Loading...",
    "common.error": "An error occurred",
    "common.add_to_cart": "Add to Cart",
    "common.buy_now": "Buy Now",
    "common.rent_now": "Rent Now",
    "common.days": "days",
    "common.per_day": "per day",
    
    // Product
    "product.available_for_sale": "Available for Purchase",
    "product.available_for_rental": "Available for Rental",
    "product.purchase_price": "Purchase Price",
    "product.rental_price": "Rental Price",
    "product.specifications": "Specifications",
    "product.description": "Description",
    
    // Rental
    "rental.select_dates": "Select Rental Period",
    "rental.start_date": "Start Date",
    "rental.end_date": "End Date",
    "rental.duration": "Duration",
    "rental.total_price": "Total Price",
    "rental.calculate": "Calculate Price",
    
    // Cart
    "cart.title": "Shopping Cart",
    "cart.empty": "Your cart is empty",
    "cart.item_purchase": "Purchase",
    "cart.item_rental": "Rental",
    "cart.subtotal": "Subtotal",
    "cart.checkout": "Proceed to Checkout",
    
    // Categories
    "category.professional": "Professional Drones",
    "category.consumer": "Consumer Drones",
    "category.racing": "Racing Drones",
    "category.camera": "Camera Drones",
  },
  fr: {
    // Navigation
    "nav.home": "Accueil",
    "nav.products": "Produits",
    "nav.cart": "Panier",
    
    // Common
    "common.loading": "Chargement...",
    "common.error": "Une erreur s'est produite",
    "common.add_to_cart": "Ajouter au Panier",
    "common.buy_now": "Acheter",
    "common.rent_now": "Louer",
    "common.days": "jours",
    "common.per_day": "par jour",
    
    // Product
    "product.available_for_sale": "Disponible à l'Achat",
    "product.available_for_rental": "Disponible à la Location",
    "product.purchase_price": "Prix d'Achat",
    "product.rental_price": "Prix de Location",
    "product.specifications": "Spécifications",
    "product.description": "Description",
    
    // Rental
    "rental.select_dates": "Sélectionner la Période de Location",
    "rental.start_date": "Date de Début",
    "rental.end_date": "Date de Fin",
    "rental.duration": "Durée",
    "rental.total_price": "Prix Total",
    "rental.calculate": "Calculer le Prix",
    
    // Cart
    "cart.title": "Panier d'Achat",
    "cart.empty": "Votre panier est vide",
    "cart.item_purchase": "Achat",
    "cart.item_rental": "Location",
    "cart.subtotal": "Sous-total",
    "cart.checkout": "Passer la Commande",
    
    // Categories
    "category.professional": "Drones Professionnels",
    "category.consumer": "Drones Grand Public",
    "category.racing": "Drones de Course",
    "category.camera": "Drones Caméra",
  },
}

// Map country codes to locales
const countryCodeToLocale = (countryCode: string): Locale => {
  if (countryCode === "fr") return "fr"
  return "en" // us, uk, etc. -> en
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en")
  const [currency, setCurrencyState] = useState<Currency>("usd")

  useEffect(() => {
    // Detect locale from URL path (e.g., /us or /fr)
    const pathSegments = window.location.pathname.split("/")
    const countryCode = pathSegments[1] // First segment after /
    
    if (countryCode) {
      const detectedLocale = countryCodeToLocale(countryCode)
      setLocaleState(detectedLocale)
      
      // Auto-switch currency based on locale
      const detectedCurrency = detectedLocale === "fr" ? "eur" : "usd"
      setCurrencyState(detectedCurrency)
    }
    
    // Also check localStorage as fallback
    const savedLocale = localStorage.getItem("locale") as Locale
    const savedCurrency = localStorage.getItem("currency") as Currency
    
    if (savedLocale && !countryCode) setLocaleState(savedLocale)
    if (savedCurrency && !countryCode) setCurrencyState(savedCurrency)
  }, [])

  const setLocale = (newLocale: Locale) => {
    setLocaleState(newLocale)
    localStorage.setItem("locale", newLocale)
    
    // Auto-switch currency based on locale
    const newCurrency = newLocale === "fr" ? "eur" : "usd"
    setCurrencyState(newCurrency)
    localStorage.setItem("currency", newCurrency)
    
    // Redirect to the appropriate country code route
    const countryCode = newLocale === "fr" ? "fr" : "us"
    const currentPath = window.location.pathname.split("/").slice(2).join("/") // Remove /xx from path
    window.location.href = `/${countryCode}/${currentPath}`
  }

  const setCurrency = (newCurrency: Currency) => {
    setCurrencyState(newCurrency)
    localStorage.setItem("currency", newCurrency)
  }

  const t = (key: string): string => {
    return translations[locale][key] || key
  }

  return (
    <LocaleContext.Provider value={{ locale, currency, setLocale, setCurrency, t }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const context = useContext(LocaleContext)
  if (!context) {
    throw new Error("useLocale must be used within LocaleProvider")
  }
  return context
}
