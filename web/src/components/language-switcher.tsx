"use client"

import { useLocale } from "@/lib/context/locale-context"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
  const { locale, setLocale } = useLocale()

  const flags = {
    en: "🇺🇸",
    fr: "🇫🇷",
  }

  const toggleLocale = () => {
    setLocale(locale === "en" ? "fr" : "en")
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button
        variant="outline"
        size="default"
        onClick={toggleLocale}
        className="gap-2 font-medium"
      >
        <Globe className="h-4 w-4" />
        <span className="text-lg">{flags[locale]}</span>
        <span className="hidden sm:inline-block uppercase">{locale}</span>
      </Button>
    </motion.div>
  )
}
