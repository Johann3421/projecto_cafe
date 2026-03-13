import Navbar from "@/components/public/Navbar"
import Footer from "@/components/public/Footer"
import HomePage from "./(public)/page"

// Root page renders the public HomePage with Navbar and Footer.
// Pages inside (public)/ get Navbar/Footer from (public)/layout.tsx,
// but the root "/" needs to explicitly include them since it's outside
// the route group.
export default function RootPage() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        <HomePage />
      </main>
      <Footer />
    </>
  )
}
