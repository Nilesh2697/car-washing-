import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Car, Home, Wrench, Smartphone, Bike, Truck } from "lucide-react"

const categories = [
  {
    id: "automotive",
    name: "Automotive Care",
    description: "Car washing, maintenance, and repair services",
    icon: Car,
    image: "/car-wash-service-professional.jpg",
    color: "from-blue-500/20 to-blue-600/20",
  },
  {
    id: "home-services",
    name: "Home Services",
    description: "Cleaning, maintenance, and repair for your home",
    icon: Home,
    image: "/home-cleaning-service-professional.jpg",
    color: "from-green-500/20 to-green-600/20",
  },
  {
    id: "bike-care",
    name: "Bike Care",
    description: "Bicycle maintenance and repair services",
    icon: Bike,
    image: "/bicycle-repair-service-mechanic.jpg",
    color: "from-orange-500/20 to-orange-600/20",
  },
  {
    id: "appliance-repair",
    name: "Appliance Repair",
    description: "Fix and maintain your household appliances",
    icon: Wrench,
    image: "/appliance-repair-technician-working.jpg",
    color: "from-purple-500/20 to-purple-600/20",
  },
  {
    id: "electronics",
    name: "Electronics",
    description: "Phone, laptop, and gadget repair services",
    icon: Smartphone,
    image: "/electronics-repair-smartphone-laptop.jpg",
    color: "from-red-500/20 to-red-600/20",
  },
  {
    id: "delivery",
    name: "Delivery Services",
    description: "Fast and reliable delivery solutions",
    icon: Truck,
    image: "/delivery-service-professional-truck.jpg",
    color: "from-teal-500/20 to-teal-600/20",
  },
]

export function CategoryGrid() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Choose Your Service Category</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Browse through our wide range of services and find the perfect vendor for your needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => {
            const IconComponent = category.icon
            return (
              <Link key={category.id} href={`/category/${category.id}`}>
                <Card className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 cursor-pointer overflow-hidden">
                  <div className={`h-48 bg-gradient-to-br ${category.color} relative overflow-hidden`}>
                    <img
                      src={category.image || "/placeholder.svg"}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                    <div className="absolute top-4 left-4 p-3 bg-background/90 rounded-full">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-muted-foreground">{category.description}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
