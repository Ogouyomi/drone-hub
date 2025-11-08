"use client"

import { useEffect, useState } from "react"
import { notFound, useParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RentalModule } from "@/components/rental-module"
import { useCart } from "@/lib/context/cart-context"
import { useLocale } from "@/lib/context/locale-context"
import { formatPrice } from "@/lib/utils"

interface EnhancedProduct {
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
}

export default function ProductPage() {
  const params = useParams()
  const handle = params?.handle as string
  const countryCode = params?.countryCode as string
  const { locale, currency, t } = useLocale()
  const { addItem } = useCart()
  
  const [product, setProduct] = useState<EnhancedProduct | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedTab, setSelectedTab] = useState<"purchase" | "rental">("purchase")
  const [addedToCart, setAddedToCart] = useState(false)

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_MEDUSA_BACKEND_URL}/store/products-enhanced?locale=${locale}`,
          {
            headers: {
              "x-publishable-api-key": process.env.NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY || "",
            },
          }
        )
        const data = await response.json()
        const foundProduct = data.products.find((p: EnhancedProduct) => p.handle === handle)
        
        if (foundProduct) {
          setProduct(foundProduct)
        }
      } catch (error) {
        console.error("Error fetching product:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [handle, locale])

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-12">
        <div className="animate-pulse">
          <div className="h-96 bg-gray-200 rounded-lg mb-4" />
          <div className="h-8 bg-gray-200 rounded w-1/2 mb-4" />
          <div className="h-4 bg-gray-200 rounded w-full mb-2" />
          <div className="h-4 bg-gray-200 rounded w-full mb-2" />
        </div>
      </div>
    )
  }

  if (!product) {
    notFound()
  }

  const salePrice = currency === "eur" ? product.sale_price_eur : product.sale_price_usd
  const rentalRate = currency === "eur" ? product.rental_daily_rate_eur : product.rental_daily_rate_usd
  const translatedTitle = product.translations[locale]?.title || product.title
  const translatedDescription = product.translations[locale]?.description || product.description

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      productTitle: translatedTitle,
      productImage: product.thumbnail,
      type: "purchase",
      price: salePrice,
      currency: currency,
    })
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleRent = (startDate: Date, endDate: Date, totalPrice: number) => {
    const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24))
    addItem({
      productId: product.id,
      productTitle: translatedTitle,
      productImage: product.thumbnail,
      type: "rental",
      price: totalPrice,
      currency: currency,
      rentalStartDate: startDate,
      rentalEndDate: endDate,
      rentalDays: days,
    })
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link
        href={`/${countryCode}/products`}
        className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-primary mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        {locale === "fr" ? "Retour aux drones" : "Back to drones"}
      </Link>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Image Gallery */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-4"
        >
          <div className="relative aspect-square rounded-lg overflow-hidden bg-gray-100">
            <Image
              src={product.thumbnail || "/placeholder.png"}
              alt={translatedTitle}
              fill
              className="object-cover"
            />
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          {product.categories && product.categories.length > 0 && (
            <span className="inline-block px-3 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
              {product.categories[0].name}
            </span>
          )}

          <h1 className="text-4xl font-bold">{translatedTitle}</h1>

          <p className="text-gray-600">{translatedDescription}</p>

          {/* Availability Badges */}
          <div className="flex gap-2">
            {product.available_for_sale && (
              <span className="px-3 py-1 text-sm bg-green-100 text-green-800 rounded-full">
                {t("product.available_for_sale")}
              </span>
            )}
            {product.available_for_rental && (
              <span className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-full">
                {t("product.available_for_rental")}
              </span>
            )}
          </div>

          {/* Tabs */}
          <div className="border-b">
            <div className="flex gap-4">
              {product.available_for_sale && (
                <button
                  onClick={() => setSelectedTab("purchase")}
                  className={`pb-2 px-1 font-medium ${
                    selectedTab === "purchase"
                      ? "border-b-2 border-primary text-primary"
                      : "text-gray-500"
                  }`}
                >
                  {locale === "fr" ? "Acheter" : "Purchase"}
                </button>
              )}
              {product.available_for_rental && (
                <button
                  onClick={() => setSelectedTab("rental")}
                  className={`pb-2 px-1 font-medium ${
                    selectedTab === "rental"
                      ? "border-b-2 border-primary text-primary"
                      : "text-gray-500"
                  }`}
                >
                  {locale === "fr" ? "Louer" : "Rental"}
                </button>
              )}
            </div>
          </div>

          {/* Tab Content */}
          {selectedTab === "purchase" && product.available_for_sale && (
            <Card>
              <CardHeader>
                <CardTitle>{t("product.purchase_price")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold text-primary">
                  {formatPrice(salePrice, currency)}
                </div>
                <Button
                  onClick={handleAddToCart}
                  className="w-full"
                  size="lg"
                >
                  {addedToCart ? "✓ " + t("common.add_to_cart") : t("common.add_to_cart")}
                </Button>
              </CardContent>
            </Card>
          )}

          {selectedTab === "rental" && product.available_for_rental && (
            <RentalModule
              dailyRate={rentalRate}
              productTitle={translatedTitle}
              onRent={handleRent}
            />
          )}
        </motion.div>
      </div>
    </div>
  )
}
