"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Clock, Shield, Phone, Award } from "lucide-react"

const vendorData = {
  "premium-auto-care": {
    basic: [
      {
        id: "vendor-1",
        name: "AutoCare Express",
        rating: 4.8,
        reviews: 234,
        price: 299,
        location: "2.5 km away",
        responseTime: "15 mins",
        image: "/vendor-autocare-express.jpg",
        badges: ["Top Rated", "Fast Response"],
        experience: "5+ years",
        completedJobs: 1200,
        phone: "+91 98765 43210",
        features: ["Same day service", "Eco-friendly products", "Certified technicians"],
      },
      {
        id: "vendor-2",
        name: "Quick Clean Motors",
        rating: 4.6,
        reviews: 189,
        price: 299,
        location: "3.2 km away",
        responseTime: "25 mins",
        image: "/vendor-quick-clean-motors.jpg",
        badges: ["Reliable", "Budget Friendly"],
        experience: "3+ years",
        completedJobs: 850,
        phone: "+91 98765 43211",
        features: ["Mobile service", "Quality guarantee", "Flexible timing"],
      },
      {
        id: "vendor-3",
        name: "Pro Wash Services",
        rating: 4.7,
        reviews: 156,
        price: 299,
        location: "1.8 km away",
        responseTime: "20 mins",
        image: "/vendor-pro-wash-services.jpg",
        badges: ["Nearby", "Experienced"],
        experience: "7+ years",
        completedJobs: 1500,
        phone: "+91 98765 43212",
        features: ["Insurance covered", "24/7 support", "Premium equipment"],
      },
    ],
    premium: [
      {
        id: "vendor-4",
        name: "Elite Auto Detailing",
        rating: 4.9,
        reviews: 312,
        price: 599,
        location: "1.2 km away",
        responseTime: "10 mins",
        image: "/vendor-elite-auto-detailing.jpg",
        badges: ["Premium", "Top Rated", "Expert"],
        experience: "10+ years",
        completedJobs: 2100,
        phone: "+91 98765 43213",
        features: ["Premium products", "Master technicians", "Lifetime warranty"],
      },
      {
        id: "vendor-5",
        name: "Luxury Car Care",
        rating: 4.8,
        reviews: 278,
        price: 599,
        location: "2.1 km away",
        responseTime: "15 mins",
        image: "/vendor-luxury-car-care.jpg",
        badges: ["Luxury", "Certified"],
        experience: "8+ years",
        completedJobs: 1800,
        phone: "+91 98765 43214",
        features: ["Luxury service", "Advanced equipment", "VIP treatment"],
      },
    ],
  },
  "sparkle-clean": {
    basic: [
      {
        id: "vendor-6",
        name: "Home Sparkle",
        rating: 4.7,
        reviews: 445,
        price: 499,
        location: "1.5 km away",
        responseTime: "30 mins",
        image: "/vendor-home-sparkle.jpg",
        badges: ["Popular", "Trusted"],
        experience: "6+ years",
        completedJobs: 2500,
        phone: "+91 98765 43215",
        features: ["Deep cleaning", "Trained staff", "Safe products"],
      },
    ],
    premium: [
      {
        id: "vendor-7",
        name: "Premium Home Care",
        rating: 4.9,
        reviews: 567,
        price: 899,
        location: "0.8 km away",
        responseTime: "20 mins",
        image: "/vendor-premium-home-care.jpg",
        badges: ["Premium", "Top Rated", "Nearby"],
        experience: "12+ years",
        completedJobs: 3200,
        phone: "+91 98765 43216",
        features: ["Complete sanitization", "Premium equipment", "Expert team"],
      },
    ],
  },
}

export function VendorListing() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const brand = searchParams.get("brand") || ""
  const plan = searchParams.get("plan") || ""

  const vendors =
    vendorData[brand as keyof typeof vendorData]?.[plan as keyof (typeof vendorData)[keyof typeof vendorData]] || []

  const handleSelectVendor = (vendorId: string) => {
    router.push(`/payment?brand=${brand}&plan=${plan}&vendor=${vendorId}`)
  }

  if (vendors.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No vendors available for the selected plan.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground">
          Showing {vendors.length} vendor{vendors.length !== 1 ? "s" : ""} for your selected plan
        </p>
      </div>

      <div className="grid gap-6">
        {vendors.map((vendor) => (
          <Card key={vendor.id} className="group hover:shadow-lg transition-all duration-300">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Vendor Image */}
                <div className="md:col-span-1">
                  <img
                    src={vendor.image || "/placeholder.svg"}
                    alt={vendor.name}
                    className="w-full h-32 md:h-full object-cover rounded-lg"
                  />
                </div>

                {/* Vendor Details */}
                <div className="md:col-span-2 space-y-4">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-xl font-semibold text-foreground">{vendor.name}</h3>
                      {vendor.badges.map((badge, index) => (
                        <Badge key={index} variant="secondary" className="text-xs">
                          {badge}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="font-semibold">{vendor.rating}</span>
                        <span>({vendor.reviews} reviews)</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Award className="h-4 w-4" />
                        <span>{vendor.experience} experience</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span>{vendor.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>Response: {vendor.responseTime}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-primary" />
                      <span>{vendor.completedJobs}+ jobs completed</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="h-4 w-4 text-primary" />
                      <span>{vendor.phone}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm font-medium">Key Features:</p>
                    <div className="flex flex-wrap gap-2">
                      {vendor.features.map((feature, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Price and Action */}
                <div className="md:col-span-1 flex flex-col justify-between">
                  <div className="text-center md:text-right">
                    <div className="text-3xl font-bold text-primary">₹{vendor.price}</div>
                    <p className="text-sm text-muted-foreground">Per service</p>
                  </div>

                  <div className="space-y-3 mt-4">
                    <Button className="w-full" onClick={() => handleSelectVendor(vendor.id)}>
                      Select & Pay
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
