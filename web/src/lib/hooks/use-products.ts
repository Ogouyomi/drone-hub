"use client"

import { useState, useEffect } from "react"
import { useLocale } from "@/lib/context/locale-context"

export interface EnhancedProduct {
  id: string
  title: string
  description: string
  handle: string
  thumbnail: string
  commercialization_mode: "sale_only" | "rental_only" | "both"
  sale_price_eur: number
  sale_price_usd: number
  rental_daily_rate_eur: number
  rental_daily_rate_usd: number
  translations: {
    en: { title: string; description: string }
    fr: { title: string; description: string }
  }
  available_for_sale: boolean
  available_for_rental: boolean
  images: Array<{ id: string; url: string }>
  categories: Array<{ id: string; name: string; handle: string }>
  variants: any[]
}

interface UseProductsReturn {
  products: EnhancedProduct[]
  loading: boolean
  error: string | null
  refetch: () => void
}

const BACKEND_URL = process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL || "http://localhost:9000"
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || ""

export function useProducts(): UseProductsReturn {
  const { locale } = useLocale()
  const [products, setProducts] = useState<EnhancedProduct[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      setError(null)

      const response = await fetch(
        `${BACKEND_URL}/store/products-enhanced?locale=${locale}`,
        {
          headers: {
            "x-publishable-api-key": PUBLISHABLE_KEY,
          },
        }
      )

      if (!response.ok) {
        throw new Error("Failed to fetch products")
      }

      const data = await response.json()
      setProducts(data.products || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
      console.error("Error fetching products:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [locale])

  return {
    products,
    loading,
    error,
    refetch: fetchProducts,
  }
}
