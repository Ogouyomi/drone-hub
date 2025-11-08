"use client"

import React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ShoppingCart, X, Calendar } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/context/cart-context"
import { useLocale } from "@/lib/context/locale-context"
import { formatPrice } from "@/lib/utils"
import { format } from "date-fns"

export function MiniCart() {
  const { items, totalItems, totalPrice, removeItem } = useCart()
  const { currency, t, locale } = useLocale()
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <div className="relative">
      {/* Cart Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2 rounded-full hover:bg-gray-100 transition-colors"
      >
        <ShoppingCart className="h-6 w-6" />
        {totalItems > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center"
          >
            {totalItems}
          </motion.span>
        )}
      </motion.button>

      {/* Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <div
              className="fixed inset-0 z-40"
              onClick={() => setIsOpen(false)}
            />

            {/* Cart Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-2xl border-2 z-50 max-h-[80vh] overflow-hidden flex flex-col"
            >
              {/* Header */}
              <div className="p-4 border-b flex items-center justify-between bg-gray-50">
                <h3 className="font-bold text-lg">{t("cart.title")}</h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-gray-200 rounded"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Items */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {items.length === 0 ? (
                  <p className="text-center text-gray-500 py-8">
                    {t("cart.empty")}
                  </p>
                ) : (
                  items.map((item) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      className="flex gap-3 bg-gray-50 rounded-lg p-3 border"
                    >
                      {/* Image */}
                      <img
                        src={item.productImage}
                        alt={item.productTitle}
                        className="w-16 h-16 object-cover rounded"
                      />

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-sm truncate">
                          {item.productTitle}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span
                            className={`text-xs px-2 py-0.5 rounded-full ${
                              item.type === "purchase"
                                ? "bg-green-100 text-green-700"
                                : "bg-blue-100 text-blue-700"
                            }`}
                          >
                            {item.type === "purchase"
                              ? t("cart.item_purchase")
                              : t("cart.item_rental")}
                          </span>
                        </div>
                        
                        {/* Rental Dates */}
                        {item.type === "rental" && item.rentalStartDate && item.rentalEndDate && (
                          <div className="flex items-center gap-1 mt-1 text-xs text-gray-600">
                            <Calendar className="h-3 w-3" />
                            <span>
                              {format(item.rentalStartDate, "MMM dd")} -{" "}
                              {format(item.rentalEndDate, "MMM dd")}
                            </span>
                            <span className="text-gray-400">
                              ({item.rentalDays} {t("common.days")})
                            </span>
                          </div>
                        )}

                        {/* Price */}
                        <p className="font-bold text-sm mt-1 text-primary">
                          {formatPrice(item.price, item.currency)}
                        </p>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-1 hover:bg-red-100 rounded text-red-600"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </motion.div>
                  ))
                )}
              </div>

              {/* Footer */}
              {items.length > 0 && (
                <div className="p-4 border-t bg-gray-50 space-y-3">
                  <div className="flex items-center justify-between text-lg font-bold">
                    <span>{t("cart.subtotal")}:</span>
                    <span className="text-primary">
                      {formatPrice(totalPrice, currency)}
                    </span>
                  </div>
                  <Link href={`/${locale}/cart`} onClick={() => setIsOpen(false)}>
                    <Button className="w-full" size="lg">
                      {t("cart.checkout")}
                    </Button>
                  </Link>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
