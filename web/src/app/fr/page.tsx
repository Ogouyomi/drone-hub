"use client"

import { Hero } from "@/components/hero"
import { ProductCatalog } from "@/components/product-catalog"

export default function HomePage() {
  return (
    <div>
      <Hero />
      <div className="container mx-auto px-4 py-16">
        <ProductCatalog />
      </div>
    </div>
  )
}
