import { Suspense } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { VendorListing } from "@/components/vendor-listing"
import { VendorFilters } from "@/components/vendor-filters"

export default function VendorsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <section className="py-12 bg-gradient-to-r from-primary/5 to-secondary/5">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h1 className="text-4xl font-bold text-foreground mb-4">Available Vendors</h1>
              <p className="text-xl text-muted-foreground">Choose from our verified service providers</p>
            </div>
          </div>
        </section>

        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              <div className="lg:col-span-1">
                <Suspense fallback={<div>Loading filters...</div>}>
                  <VendorFilters />
                </Suspense>
              </div>
              <div className="lg:col-span-3">
                <Suspense fallback={<div>Loading vendors...</div>}>
                  <VendorListing />
                </Suspense>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
