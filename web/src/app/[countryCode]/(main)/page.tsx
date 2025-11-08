import { Metadata } from "next"
import { Hero } from "@/components/hero"
import { ProductCatalog } from "@/components/product-catalog"

export const metadata: Metadata = {
  title: "Drone Hub - Premium Drones for Sale & Rental",
  description:
    "Discover our selection of professional and consumer drones. Buy or rent the latest models from DJI, Autel and more.",
}

export default async function Home(props: {
  params: Promise<{ countryCode: string }>
}) {
  const params = await props.params
  const { countryCode } = params

  return (
    <>
      <Hero />
      <div className="py-12">
        <ProductCatalog />
      </div>
    </>
  )
}
