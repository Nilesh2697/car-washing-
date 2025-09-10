import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { BrandGrid } from "@/components/brand-grid"
import { CategoryHero } from "@/components/category-hero"

interface CategoryPageProps {
  params: {
    categoryId: string
  }
}

export default function CategoryPage({ params }: CategoryPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <CategoryHero categoryId={params.categoryId} />
        <BrandGrid categoryId={params.categoryId} />
      </main>
      <Footer />
    </div>
  )
}
