import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BrandHero } from "@/components/brand-hero"
import { PlanSelection } from "@/components/plan-selection"

interface BrandPageProps {
  params: {
    brandId: string
  }
}

export default function BrandPage({ params }: BrandPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <BrandHero brandId={params.brandId} />
        <PlanSelection brandId={params.brandId} />
      </main>
      <Footer />
    </div>
  )
}
