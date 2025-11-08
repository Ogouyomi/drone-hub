"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/lib/context/locale-context"
import { formatPrice } from "@/lib/utils"
import { EnhancedProduct } from "@/lib/hooks/use-products"
import { ShoppingCart, Calendar, ArrowRight } from "lucide-react"

interface ProductCardProps {
  product: EnhancedProduct
  index: number
}

export function ProductCard({ product, index }: ProductCardProps) {
  const { locale, currency, t } = useLocale()

  const salePrice =
    currency === "eur" ? product.sale_price_eur : product.sale_price_usd
  const rentalPrice =
    currency === "eur"
      ? product.rental_daily_rate_eur
      : product.rental_daily_rate_usd

  const title = product.translations[locale]?.title || product.title
  const description =
    product.translations[locale]?.description || product.description

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      whileHover={{ y: -8 }}
      className="h-full"
    >
      <Card className="h-full flex flex-col overflow-hidden group hover:shadow-2xl transition-all duration-300 border-2 hover:border-primary/50">
        {/* Image */}
        <Link href={`/${locale}/products/${product.handle}`}>
          <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
            <Image
              src={product.thumbnail || product.images[0]?.url}
              alt={title}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.available_for_sale && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
                >
                  {t("product.available_for_sale")}
                </motion.div>
              )}
              {product.available_for_rental && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 }}
                  className="bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
                >
                  {t("product.available_for_rental")}
                </motion.div>
              )}
            </div>

            {/* Category Badge */}
            {product.categories[0] && (
              <div className="absolute bottom-4 right-4">
                <span className="bg-black/70 text-white px-3 py-1 rounded-full text-xs font-medium backdrop-blur-sm">
                  {product.categories[0].name}
                </span>
              </div>
            )}
          </div>
        </Link>

        <CardContent className="flex-1 p-6">
          <Link
            href={`/${locale}/products/${product.handle}`}
            className="group/link"
          >
            <h3 className="font-bold text-xl mb-2 group-hover/link:text-primary transition-colors line-clamp-1">
              {title}
            </h3>
          </Link>
          <p className="text-sm text-gray-600 line-clamp-2 mb-4">
            {description}
          </p>

          {/* Pricing */}
          <div className="space-y-2">
            {product.available_for_sale && (
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-gray-500">
                  {t("product.purchase_price")}:
                </span>
                <span className="text-2xl font-bold text-primary">
                  {formatPrice(salePrice, currency)}
                </span>
              </div>
            )}
            {product.available_for_rental && (
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-gray-500">
                  {t("product.rental_price")}:
                </span>
                <span className="text-lg font-semibold text-blue-600">
                  {formatPrice(rentalPrice, currency)}
                  <span className="text-xs text-gray-500 ml-1">
                    / {t("common.days")}
                  </span>
                </span>
              </div>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-6 pt-0 flex gap-2">
          {product.available_for_sale && (
            <Button className="flex-1 group/btn" size="default">
              <ShoppingCart className="mr-2 h-4 w-4 group-hover/btn:animate-bounce" />
              {t("common.buy_now")}
            </Button>
          )}
          {product.available_for_rental && (
            <Button
              variant={product.available_for_sale ? "outline" : "default"}
              className="flex-1 group/btn"
              size="default"
            >
              <Calendar className="mr-2 h-4 w-4 group-hover/btn:animate-pulse" />
              {t("common.rent_now")}
            </Button>
          )}
        </CardFooter>

        {/* View Details Link */}
        <div className="px-6 pb-4">
          <Link
            href={`/${locale}/products/${product.handle}`}
            className="text-sm text-primary hover:underline flex items-center gap-1 group/link"
          >
            View Details
            <ArrowRight className="h-3 w-3 group-hover/link:translate-x-1 transition-transform" />
          </Link>
        </div>
      </Card>
    </motion.div>
  )
}
