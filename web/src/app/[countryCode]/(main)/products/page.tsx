import { Metadata } from "next"
import { ProductCatalog } from "@/components/product-catalog"

export const metadata: Metadata = {
  title: "All Drones - Drone Hub",
  description: "Browse our complete collection of professional and consumer drones available for purchase or rental.",
}

export default async function ProductsPage(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params

  return (
    <div className="py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">All Drones</h1>
        <ProductCatalog />
      </div>
    </div>
  )
}
