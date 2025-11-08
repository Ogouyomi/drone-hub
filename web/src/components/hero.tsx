"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/lib/context/locale-context"
import { ArrowRight, Sparkles, Zap, Shield } from "lucide-react"

export function Hero() {
  const { locale } = useLocale()

  const features = [
    {
      icon: Sparkles,
      title: "Premium Drones",
      description: "Latest models from DJI & Autel",
    },
    {
      icon: Zap,
      title: "Instant Rental",
      description: "Book online in minutes",
    },
    {
      icon: Shield,
      title: "Full Insurance",
      description: "Protected coverage included",
    },
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="container mx-auto px-4 py-20 md:py-32 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg border"
            >
              <Sparkles className="h-4 w-4 text-yellow-500" />
              <span className="text-sm font-medium">
                {locale === "fr" ? "Nouveau : Location en ligne" : "New: Online Rental"}
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl font-black tracking-tight">
              {locale === "fr" ? (
                <>
                  Votre Drone
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                    Pro ou Loisir
                  </span>
                </>
              ) : (
                <>
                  Your Dream Drone
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
                    Buy or Rent
                  </span>
                </>
              )}
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed">
              {locale === "fr"
                ? "Découvrez notre sélection de drones professionnels et grand public. Achetez ou louez selon vos besoins."
                : "Discover our selection of professional and consumer drones. Buy or rent according to your needs."}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link href={`/${locale}/products`}>
                <Button size="xl" className="group shadow-lg">
                  {locale === "fr" ? "Voir les Drones" : "View Drones"}
                  <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href={`/${locale}/products`}>
                <Button
                  size="xl"
                  variant="outline"
                  className="shadow-lg bg-white"
                >
                  {locale === "fr" ? "Louer Maintenant" : "Rent Now"}
                </Button>
              </Link>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="text-center space-y-2"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-white shadow-lg">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{feature.title}</p>
                    <p className="text-xs text-gray-600">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="relative hidden lg:block"
          >
            <motion.div
              animate={{
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative z-10"
            >
              <img
                src="https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800&h=800&fit=crop"
                alt="Drone"
                className="rounded-2xl shadow-2xl"
              />
            </motion.div>

            {/* Floating Elements */}
            <motion.div
              animate={{
                y: [0, 15, 0],
                rotate: [0, 5, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-20 blur-2xl"
            />
            <motion.div
              animate={{
                y: [0, -15, 0],
                rotate: [0, -5, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -bottom-10 -left-10 w-40 h-40 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-full opacity-20 blur-2xl"
            />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
