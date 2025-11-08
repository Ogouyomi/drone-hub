"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { useLocale } from "@/lib/context/locale-context"
import { LanguageSwitcher } from "@/components/language-switcher"
import { MiniCart } from "@/components/mini-cart"
import { Plane } from "lucide-react"

export function Header() {
  const { locale, t } = useLocale()
  
  // Map locale to country code for URLs
  const countryCode = locale === "fr" ? "fr" : "us"

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60"
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link
            href={`/${countryCode}`}
            className="flex items-center gap-2 font-bold text-2xl hover:text-primary transition-colors group"
          >
            <motion.div
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
            >
              <Plane className="h-8 w-8 text-primary" />
            </motion.div>
            <span className="hidden sm:inline-block">
              Drone <span className="text-primary">Hub</span>
            </span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <Link
              href={`/${countryCode}`}
              className="hover:text-primary transition-colors"
            >
              {t("nav.home")}
            </Link>
            <Link
              href={`/${countryCode}/products`}
              className="hover:text-primary transition-colors"
            >
              {t("nav.products")}
            </Link>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            <LanguageSwitcher />
            <MiniCart />
          </div>
        </div>
      </div>
    </motion.header>
  )
}
