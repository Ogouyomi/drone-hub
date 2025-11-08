"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { DateRange } from "react-day-picker"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { DateRangePicker } from "@/components/ui/date-range-picker"
import { useLocale } from "@/lib/context/locale-context"
import { formatPrice, calculateRentalDays, calculateRentalPrice } from "@/lib/utils"
import { Calendar, Clock, CreditCard } from "lucide-react"

interface RentalModuleProps {
  dailyRate: number
  productTitle: string
  onRent?: (startDate: Date, endDate: Date, totalPrice: number) => void
}

export function RentalModule({ dailyRate, productTitle, onRent }: RentalModuleProps) {
  const { currency, t } = useLocale()
  const [dateRange, setDateRange] = useState<DateRange | undefined>()
  const [showPrice, setShowPrice] = useState(false)

  const days = dateRange?.from && dateRange?.to 
    ? calculateRentalDays(dateRange.from, dateRange.to) 
    : 0

  const totalPrice = days > 0 ? calculateRentalPrice(dailyRate, days) : 0

  const handleCalculate = () => {
    if (dateRange?.from && dateRange?.to) {
      setShowPrice(true)
    }
  }

  const handleRent = () => {
    if (dateRange?.from && dateRange?.to && onRent) {
      onRent(dateRange.from, dateRange.to, totalPrice)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-2 border-blue-200 shadow-xl">
        <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50">
          <CardTitle className="flex items-center gap-2 text-xl">
            <Calendar className="h-6 w-6 text-blue-600" />
            {t("rental.select_dates")}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 p-6">
          {/* Date Range Picker */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {t("rental.start_date")} & {t("rental.end_date")}
            </label>
            <DateRangePicker
              dateRange={dateRange}
              onDateRangeChange={(range) => {
                setDateRange(range)
                setShowPrice(false)
              }}
            />
          </div>

          {/* Duration Display */}
          <AnimatePresence>
            {days > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-blue-50 rounded-lg p-4 border border-blue-200"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-blue-900">
                    {t("rental.duration")}:
                  </span>
                  <span className="text-2xl font-bold text-blue-600">
                    {days} {t("common.days")}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Price Calculation */}
          <AnimatePresence>
            {showPrice && totalPrice > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border-2 border-green-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">
                    {formatPrice(dailyRate, currency)} × {days} {t("common.days")}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-semibold text-gray-900">
                    {t("rental.total_price")}:
                  </span>
                  <div className="text-right">
                    <motion.span
                      key={totalPrice}
                      initial={{ scale: 1.2, color: "#10b981" }}
                      animate={{ scale: 1, color: "#059669" }}
                      className="text-3xl font-bold text-green-600 flex items-center gap-2"
                    >
                      <CreditCard className="h-6 w-6" />
                      {formatPrice(totalPrice, currency)}
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons */}
          <div className="flex gap-3">
            {!showPrice ? (
              <Button
                onClick={handleCalculate}
                disabled={!dateRange?.from || !dateRange?.to}
                className="flex-1"
                size="lg"
              >
                {t("rental.calculate")}
              </Button>
            ) : (
              <>
                <Button
                  onClick={() => setShowPrice(false)}
                  variant="outline"
                  className="flex-1"
                  size="lg"
                >
                  Change Dates
                </Button>
                <Button
                  onClick={handleRent}
                  className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700"
                  size="lg"
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  {t("common.rent_now")}
                </Button>
              </>
            )}
          </div>

          {/* Info Text */}
          <p className="text-xs text-gray-500 text-center">
            * Prices calculated automatically based on rental duration
          </p>
        </CardContent>
      </Card>
    </motion.div>
  )
}
