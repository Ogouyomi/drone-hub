"use client"

import { useState, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { motion } from "framer-motion"
import Image from "next/image"
import { useProducts, EnhancedProduct } from "@/lib/hooks/use-products"
import { useLocale } from "@/lib/context/locale-context"
import { useCart } from "@/lib/context/cart-context"
import { formatPrice } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { RentalModule } from "@/components/rental-module"
import {
  ShoppingCart,
  ArrowLeft,
  Check,
  Loader2,
} from "lucide-react"
import Link from "next/link"

export default function ProductDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { products, loading } = useProducts()
  const { locale, currency, t } = useLocale()
  const { addItem } = useCart()
  const [activeTab, setActiveTab] = useState<"purchase" | "rental">("purchase")
  const [addedToCart, setAddedToCart] = useState(false)

  const product = products.find((p) => p.handle === params.handle)

  const handlePurchase = () => {
    if (!product) return

    const price =
      currency === "eur" ? product.sale_price_eur : product.sale_price_usd

    addItem({
      productId: product.id,
      productTitle: product.translations[locale]?.title || product.title,
      productImage: product.thumbnail || product.images[0]?.url,
      type: "purchase",
      price,
      currency,
    })

    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const handleRent = (startDate: Date, endDate: Date, totalPrice: number) => {
    if (!product) return

    const days = Math.ceil(
      (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
    )

    addItem({
      productId: product.id,
      productTitle: product.translations[locale]?.title || product.title,
      productImage: product.thumbnail || product.images[0]?.url,
      type: "rental",
      price: totalPrice,
      currency,
      rentalStartDate: startDate,
      rentalEndDate: endDate,
      rentalDays: days,
    })

    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
        </div>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Produit non trouvé</h1>
          <Link href={`/${locale}/products`}>
            <Button>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Retour aux Produits
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const title = product.translations[locale]?.title || product.title
  const description =
    product.translations[locale]?.description || product.description
  const salePrice =
    currency === "eur" ? product.sale_price_eur : product.sale_price_usd
  const rentalPrice =
    currency === "eur"
      ? product.rental_daily_rate_eur
      : product.rental_daily_rate_usd

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-6">
        <Link
          href={`/${locale}/products`}
          className="inline-flex items-center text-sm hover:text-primary transition-colors"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Retour aux drones
        </Link>
      </div>

      <div className="container mx-auto px-4 pb-16">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <Card className="overflow-hidden">
              <div className="relative aspect-square bg-gray-100">
                <Image
                  src={product.thumbnail || product.images[0]?.url}
                  alt={title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </Card>
            {product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-4">
                {product.images.slice(0, 4).map((img) => (
                  <Card key={img.id} className="overflow-hidden cursor-pointer hover:ring-2 hover:ring-primary transition-all">
                    <div className="relative aspect-square bg-gray-100">
                      <Image
                        src={img.url}
                        alt={title}
                        fill
                        className="object-cover"
                      />
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Title & Category */}
            <div>
              {product.categories[0] && (
                <p className="text-sm text-primary font-medium mb-2">
                  {product.categories[0].name}
                </p>
              )}
              <h1 className="text-4xl font-black tracking-tight">{title}</h1>
            </div>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed">{description}</p>

            {/* Badges */}
            <div className="flex gap-2">
              {product.available_for_sale && (
                <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                  <Check className="h-4 w-4" />
                  {t("product.available_for_sale")}
                </span>
              )}
              {product.available_for_rental && (
                <span className="inline-flex items-center gap-1 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  <Check className="h-4 w-4" />
                  {t("product.available_for_rental")}
                </span>
              )}
            </div>

            {/* Tabs */}
            <div className="border-b">
              <div className="flex gap-4">
                {product.available_for_sale && (
                  <button
                    onClick={() => setActiveTab("purchase")}
                    className={`pb-4 px-2 font-medium transition-colors ${
                      activeTab === "purchase"
                        ? "border-b-2 border-primary text-primary"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    {t("cart.item_purchase")}
                  </button>
                )}
                {product.available_for_rental && (
                  <button
                    onClick={() => setActiveTab("rental")}
                    className={`pb-4 px-2 font-medium transition-colors ${
                      activeTab === "rental"
                        ? "border-b-2 border-primary text-primary"
                        : "text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    {t("cart.item_rental")}
                  </button>
                )}
              </div>
            </div>

            {/* Purchase Tab */}
            {activeTab === "purchase" && product.available_for_sale && (
              <motion.div
                key="purchase"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
              >
                <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
                  <CardContent className="p-6">
                    <div className="flex items-end justify-between mb-4">
                      <span className="text-sm text-gray-600">
                        {t("product.purchase_price")}
                      </span>
                      <span className="text-4xl font-black text-green-600">
                        {formatPrice(salePrice, currency)}
                      </span>
                    </div>
                    <Button
                      onClick={handlePurchase}
                      size="lg"
                      className="w-full"
                    >
                      {addedToCart ? (
                        <>
                          <Check className="mr-2 h-5 w-5" />
                          Ajouté au Panier!
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="mr-2 h-5 w-5" />
                          {t("common.add_to_cart")}
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Rental Tab */}
            {activeTab === "rental" && product.available_for_rental && (
              <motion.div
                key="rental"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <RentalModule
                  dailyRate={rentalPrice}
                  productTitle={title}
                  onRent={handleRent}
                />
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}
