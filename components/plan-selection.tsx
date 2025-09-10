"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check, Star } from "lucide-react"

const planData = {
  "premium-auto-care": [
    {
      id: "basic",
      name: "Basic Wash",
      price: 299,
      originalPrice: 399,
      duration: "30 mins",
      description: "Essential car cleaning service",
      features: ["Exterior wash", "Interior vacuum", "Dashboard cleaning", "Basic tire cleaning"],
      popular: false,
    },
    {
      id: "premium",
      name: "Premium Care",
      price: 599,
      originalPrice: 799,
      duration: "60 mins",
      description: "Complete car care package",
      features: [
        "Everything in Basic",
        "Interior deep cleaning",
        "Wax coating",
        "Tire shine",
        "Air freshener",
        "Engine bay cleaning",
      ],
      popular: true,
    },
    {
      id: "luxury",
      name: "Luxury Detailing",
      price: 999,
      originalPrice: 1299,
      duration: "90 mins",
      description: "Premium detailing experience",
      features: [
        "Everything in Premium",
        "Paint protection",
        "Leather conditioning",
        "Ceramic coating",
        "Headlight restoration",
        "Complete sanitization",
      ],
      popular: false,
    },
  ],
  "sparkle-clean": [
    {
      id: "basic",
      name: "Basic Cleaning",
      price: 499,
      originalPrice: 699,
      duration: "2 hours",
      description: "Essential home cleaning",
      features: ["Living room cleaning", "Kitchen cleaning", "Bathroom cleaning", "Floor mopping"],
      popular: false,
    },
    {
      id: "premium",
      name: "Deep Clean",
      price: 899,
      originalPrice: 1199,
      duration: "4 hours",
      description: "Comprehensive home cleaning",
      features: [
        "Everything in Basic",
        "Bedroom cleaning",
        "Balcony cleaning",
        "Appliance cleaning",
        "Window cleaning",
        "Sanitization",
      ],
      popular: true,
    },
  ],
}

interface PlanSelectionProps {
  brandId: string
}

export function PlanSelection({ brandId }: PlanSelectionProps) {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)
  const router = useRouter()
  const plans = planData[brandId as keyof typeof planData] || []

  const handlePlanSelect = (planId: string) => {
    setSelectedPlan(planId)
    // Navigate to vendor listing with selected plan
    router.push(`/vendors?brand=${brandId}&plan=${planId}`)
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Choose Your Service Plan</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Select the plan that best fits your needs and budget
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`relative group hover:shadow-xl transition-all duration-300 cursor-pointer ${
                plan.popular ? "ring-2 ring-primary scale-105" : "hover:-translate-y-2"
              }`}
              onClick={() => handlePlanSelect(plan.id)}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1">
                  <Star className="h-3 w-3 mr-1" />
                  Most Popular
                </Badge>
              )}

              <CardHeader className="text-center pb-4">
                <CardTitle className="text-2xl font-bold text-foreground">{plan.name}</CardTitle>
                <p className="text-muted-foreground">{plan.description}</p>
                <div className="space-y-2">
                  <div className="flex items-center justify-center space-x-2">
                    <span className="text-4xl font-bold text-primary">₹{plan.price}</span>
                    <span className="text-lg text-muted-foreground line-through">₹{plan.originalPrice}</span>
                  </div>
                  <p className="text-sm text-muted-foreground">Duration: {plan.duration}</p>
                </div>
              </CardHeader>

              <CardContent className="space-y-6">
                <ul className="space-y-3">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <Check className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full" size="lg" variant={plan.popular ? "default" : "outline"}>
                  Select This Plan
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
