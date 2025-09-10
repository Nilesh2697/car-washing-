import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Clock } from "lucide-react"

const brandData = {
  automotive: [
    {
      id: "premium-auto-care",
      name: "Premium Auto Care",
      description: "Professional car washing and detailing services",
      rating: 4.8,
      reviews: 1250,
      location: "Citywide Service",
      responseTime: "30 mins",
      image: "/premium-auto-care-logo.jpg",
      badge: "Top Rated",
    },
    {
      id: "quick-wash-pro",
      name: "QuickWash Pro",
      description: "Fast and efficient car cleaning solutions",
      rating: 4.6,
      reviews: 890,
      location: "Multiple Locations",
      responseTime: "45 mins",
      image: "/quick-wash-pro-logo.jpg",
      badge: "Fast Service",
    },
    {
      id: "elite-car-service",
      name: "Elite Car Service",
      description: "Luxury car care and maintenance specialists",
      rating: 4.9,
      reviews: 650,
      location: "Premium Areas",
      responseTime: "1 hour",
      image: "/elite-car-service-logo.jpg",
      badge: "Premium",
    },
  ],
  "home-services": [
    {
      id: "sparkle-clean",
      name: "Sparkle Clean",
      description: "Complete home cleaning and maintenance",
      rating: 4.7,
      reviews: 2100,
      location: "All Areas",
      responseTime: "2 hours",
      image: "/sparkle-clean-logo.jpg",
      badge: "Most Popular",
    },
    {
      id: "home-heroes",
      name: "Home Heroes",
      description: "Professional home repair and maintenance",
      rating: 4.8,
      reviews: 1450,
      location: "Citywide",
      responseTime: "1 hour",
      image: "/home-heroes-logo.jpg",
      badge: "Reliable",
    },
  ],
  "bike-care": [
    {
      id: "cycle-masters",
      name: "Cycle Masters",
      description: "Expert bicycle repair and maintenance",
      rating: 4.9,
      reviews: 780,
      location: "Bike Stations",
      responseTime: "45 mins",
      image: "/cycle-masters-logo.jpg",
      badge: "Expert",
    },
    {
      id: "pedal-perfect",
      name: "Pedal Perfect",
      description: "Complete bike care solutions",
      rating: 4.6,
      reviews: 520,
      location: "Mobile Service",
      responseTime: "1 hour",
      image: "/pedal-perfect-logo.jpg",
      badge: "Mobile",
    },
  ],
}

interface BrandGridProps {
  categoryId: string
}

export function BrandGrid({ categoryId }: BrandGridProps) {
  const brands = brandData[categoryId as keyof typeof brandData] || []

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Choose Your Preferred Brand</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select from our verified and trusted service providers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {brands.map((brand) => (
            <Link key={brand.id} href={`/brand/${brand.id}`}>
              <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden">
                <div className="relative">
                  <img
                    src={brand.image || "/placeholder.svg"}
                    alt={brand.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">{brand.badge}</Badge>
                </div>
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                        {brand.name}
                      </h3>
                      <p className="text-muted-foreground">{brand.description}</p>
                    </div>

                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{brand.rating}</span>
                        <span className="text-muted-foreground">({brand.reviews})</span>
                      </div>
                    </div>

                    <div className="space-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{brand.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4" />
                        <span>Response time: {brand.responseTime}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
