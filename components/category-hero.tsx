import { Car, Home, Wrench, Smartphone, Bike, Truck } from "lucide-react"

const categoryData = {
  automotive: {
    name: "Automotive Care",
    description: "Professional car washing, maintenance, and repair services at your doorstep",
    icon: Car,
    image: "/car-wash-service-professional.jpg",
  },
  "home-services": {
    name: "Home Services",
    description: "Comprehensive cleaning, maintenance, and repair services for your home",
    icon: Home,
    image: "/home-cleaning-service-professional.jpg",
  },
  "bike-care": {
    name: "Bike Care",
    description: "Expert bicycle maintenance and repair services by certified mechanics",
    icon: Bike,
    image: "/bicycle-repair-service-mechanic.jpg",
  },
  "appliance-repair": {
    name: "Appliance Repair",
    description: "Fix and maintain your household appliances with expert technicians",
    icon: Wrench,
    image: "/appliance-repair-technician-working.jpg",
  },
  electronics: {
    name: "Electronics Repair",
    description: "Professional phone, laptop, and gadget repair services",
    icon: Smartphone,
    image: "/electronics-repair-smartphone-laptop.jpg",
  },
  delivery: {
    name: "Delivery Services",
    description: "Fast and reliable delivery solutions for all your needs",
    icon: Truck,
    image: "/delivery-service-professional-truck.jpg",
  },
}

interface CategoryHeroProps {
  categoryId: string
}

export function CategoryHero({ categoryId }: CategoryHeroProps) {
  const category = categoryData[categoryId as keyof typeof categoryData]

  if (!category) {
    return null
  }

  const IconComponent = category.icon

  return (
    <section className="py-20 bg-gradient-to-r from-primary/10 to-secondary/10">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <div className="p-4 bg-primary/10 rounded-full">
                <IconComponent className="h-8 w-8 text-primary" />
              </div>
              <div>
                <h1 className="text-4xl lg:text-5xl font-bold text-foreground">{category.name}</h1>
                <p className="text-primary font-semibold">Choose Your Preferred Brand</p>
              </div>
            </div>
            <p className="text-xl text-muted-foreground leading-relaxed">{category.description}</p>
          </div>
          <div className="relative">
            <img
              src={category.image || "/placeholder.svg"}
              alt={category.name}
              className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
