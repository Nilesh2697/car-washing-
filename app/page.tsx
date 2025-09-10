import { Header } from "@/components/header"
import { HeroSlider } from "@/components/hero-slider"
import { CategoryGrid } from "@/components/category-grid"
import { HowItWorks } from "@/components/how-it-works"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSlider />
        <CategoryGrid />
        <HowItWorks />
      </main>
      <Footer />
    </div>
  )
}
