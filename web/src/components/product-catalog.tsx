"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { useProducts } from "@/lib/hooks/use-products"
import { useLocale } from "@/lib/context/locale-context"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Loader2, Filter } from "lucide-react"

export function ProductCatalog() {
  const { products, loading, error } = useProducts()
  const { t } = useLocale()
  const [filter, setFilter] = useState<"all" | "sale" | "rental">("all")

  const filteredProducts = useMemo(() => {
    if (filter === "all") return products
    if (filter === "sale")
      return products.filter((p) => p.available_for_sale)
    if (filter === "rental")
      return products.filter((p) => p.available_for_rental)
    return products
  }, [products, filter])

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg text-gray-600">{t("common.loading")}</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-lg text-red-600">{t("common.error")}</p>
          <p className="text-sm text-gray-500 mt-2">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header avec Filtres */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-3xl font-bold tracking-tight">
            {t("nav.products")}
          </h2>
          <p className="text-gray-600 mt-1">
            {filteredProducts.length} {filteredProducts.length === 1 ? "drone" : "drones"}
          </p>
        </div>

        <div className="flex gap-2 flex-wrap">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
            className="gap-2"
          >
            <Filter className="h-4 w-4" />
            All
          </Button>
          <Button
            variant={filter === "sale" ? "default" : "outline"}
            onClick={() => setFilter("sale")}
          >
            Purchase Only
          </Button>
          <Button
            variant={filter === "rental" ? "default" : "outline"}
            onClick={() => setFilter("rental")}
          >
            Rental Only
          </Button>
        </div>
      </motion.div>

      {/* Grid de Produits */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-gray-600">No products found with this filter.</p>
        </div>
      )}
    </div>
  )
}
