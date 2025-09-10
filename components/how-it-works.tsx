import { Card, CardContent } from "@/components/ui/card"
import { Search, Calendar, CreditCard, CheckCircle } from "lucide-react"

const steps = [
  {
    icon: Search,
    title: "Choose Category",
    description: "Browse through our service categories and select what you need",
  },
  {
    icon: Calendar,
    title: "Select Plan",
    description: "Choose from our flexible plans that fit your budget and requirements",
  },
  {
    icon: CreditCard,
    title: "Make Payment",
    description: "Secure payment processing with multiple payment options available",
  },
  {
    icon: CheckCircle,
    title: "Get Service",
    description: "Connect with verified vendors and get quality service at your doorstep",
  },
]

export function HowItWorks() {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get started with our simple 4-step process to connect with the best service providers
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <Card key={index} className="text-center group hover:shadow-lg transition-shadow">
                <CardContent className="p-8">
                  <div className="mb-6 relative">
                    <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto group-hover:bg-primary/20 transition-colors">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                    <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
