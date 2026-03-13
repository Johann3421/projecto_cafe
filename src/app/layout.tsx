import type { Metadata } from "next";
import { Merriweather, Poppins } from "next/font/google";
import { ToastProvider } from "@/components/ui/Toast";
import "./globals.css";

const merriweather = Merriweather({
  variable: "--font-merriweather",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Origen Coffee | Café de Especialidad en Huánuco",
    template: "%s | Origen Coffee",
  },
  description:
    "Café de especialidad peruano cultivado a más de 1,600 msnm. Experimenta sabores únicos de Huánuco con métodos de preparación artesanales.",
  keywords: [
    "café especialidad huánuco",
    "café peruano",
    "coffee shop huánuco",
    "café origen",
    "café artesanal perú",
  ],
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://origencoffee.pe",
  ),
  openGraph: {
    type: "website",
    locale: "es_PE",
    siteName: "Origen Coffee",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${merriweather.variable} ${poppins.variable} font-sans antialiased bg-cream-50 text-bark`}
        suppressHydrationWarning
      >
        {children}
        <ToastProvider />
      </body>
    </html>
  );
}
