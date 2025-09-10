import { Star, MapPin, Clock, Shield } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const brandDetails = {
  "premium-auto-care": {
    name: "Premium Auto Care",
    description: "Professional car washing and detailing services with over 10 years of experience",
    rating: 4.8,
    reviews: 1250,
    location: "Citywide Service",
    responseTime: "30 mins",
    image: "/premium-auto-care-hero.jpg",
    badge: "Top Rated",
    features: ["Eco-friendly products", "Certified technicians", "Insurance covered", "24/7 support"],
  },
  "quick-wash-pro": {
    name: "QuickWash Pro",
    description: "Fast and efficient car cleaning solutions for busy professionals",
    rating: 4.6,
    reviews: 890,
    location: "Multiple Locations",
    responseTime: "45 mins",
    image: "/quick-wash-pro-hero.jpg",
    badge: "Fast Service",
    features: ["Express service", "Mobile app booking", "Quality guarantee", "Flexible timing"],
  },
  "sparkle-clean": {
    name: "Sparkle Clean",
    description: "Complete home cleaning and maintenance services for modern families",
    rating: 4.7,
    reviews: 2100,
    location: "All Areas",
    responseTime: "2 hours",
    image: "/sparkle-clean-hero.jpg",
    badge: "Most Popular",
    features: ["Deep cleaning", "Trained staff", "Safe products", "Regular maintenance"],
  },
}

interface BrandHeroProps {
  brandId: string
}

export function BrandHero({ brandId }: BrandHeroProps) {
  const brand = brandDetails[brandId as keyof typeof brandDetails]

  if (!brand) {
    return null
  }

  return (
    <section className="py-20 bg-gradient-to-r from-primary/5 to-secondary/5">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              <Badge className="bg-primary text-primary-foreground w-fit">{brand.badge}</Badge>
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground">{brand.name}</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">{brand.description}</p>
            </div>

            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                <span className="font-semibold text-lg">{brand.rating}</span>
                <span className="text-muted-foreground">({brand.reviews} reviews)</span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary" />
                <span>{brand.location}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4 text-primary" />
                <span>Response: {brand.responseTime}</span>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-primary" />
                <span className="font-semibold">Key Features:</span>
              </div>
              <ul className="grid grid-cols-2 gap-2">
                {brand.features.map((feature, index) => (
                  <li key={index} className="flex items-center space-x-2 text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="relative">
            <img
              src={brand.image || "/placeholder.svg"}
              alt={brand.name}
              className="w-full h-[500px] object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
