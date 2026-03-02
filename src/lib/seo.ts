import type { Metadata } from "next"

const BASE_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
const SHOP_NAME = process.env.NEXT_PUBLIC_SHOP_NAME || "Origen Coffee"

export function generatePageMetadata(
  opts: { title: string; description: string; path?: string }
): Metadata {
  const { title, description, path = "" } = opts
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${SHOP_NAME}`,
      description,
      url: `${BASE_URL}${path}`,
      siteName: SHOP_NAME,
      locale: "es_PE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${SHOP_NAME}`,
      description,
    },
    alternates: {
      canonical: `${BASE_URL}${path}`,
    },
  }
}

export function generateShopJsonLd(categories: any[] = []) {
  return {
    "@context": "https://schema.org",
    "@type": ["CafeOrCoffeeShop", "LocalBusiness"],
    name: SHOP_NAME,
    description:
      "Café de especialidad en Huánuco con granos de origen peruano y métodos artesanales.",
    url: BASE_URL,
    telephone: process.env.NEXT_PUBLIC_SHOP_PHONE,
    priceRange: "S/8 - S/28",
    servesCuisine: "Café de especialidad, Repostería artesanal",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jr. General Prado 640",
      addressLocality: "Huánuco",
      addressRegion: "Huánuco",
      postalCode: "10001",
      addressCountry: "PE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: process.env.NEXT_PUBLIC_SHOP_LAT,
      longitude: process.env.NEXT_PUBLIC_SHOP_LNG,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "08:00",
        closes: "21:00",
      },
    ],
    hasMenu: `${BASE_URL}/menu`,
    menu: {
      "@type": "Menu",
      name: "Carta Origen Coffee",
      hasMenuSection: categories.map((cat: any) => ({
        "@type": "MenuSection",
        name: cat.name,
        hasMenuItem: cat.products?.map((p: any) => ({
          "@type": "MenuItem",
          name: p.name,
          description: p.description,
          offers: {
            "@type": "Offer",
            price: p.basePrice?.toString(),
            priceCurrency: "PEN",
          },
          suitableForDiet: [
            ...(p.isVegan ? ["https://schema.org/VeganDiet"] : []),
            ...(p.isGlutenFree ? ["https://schema.org/GlutenFreeDiet"] : []),
          ],
        })),
      })),
    },
  }
}
