import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import { LocaleProvider } from "@/lib/context/locale-context"
import { CartProvider } from "@/lib/context/cart-context"
import { Header } from "@/components/header"
import "styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
  title: "Drone Hub - Professional & Consumer Drones",
  description: "Buy or rent professional and consumer drones. DJI, Autel and more.",
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="en" data-mode="light">
      <body className="min-h-screen bg-white">
        <LocaleProvider>
          <CartProvider>
            <Header />
            <main className="relative">{props.children}</main>
          </CartProvider>
        </LocaleProvider>
      </body>
    </html>
  )
}
