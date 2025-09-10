"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

const slides = [
  {
    id: 1,
    title: "Premium Services at Your Doorstep",
    subtitle: "Connect with trusted vendors for all your needs",
    description: "From automotive care to home services, find the perfect vendor for your requirements",
    image: "/modern-car-service-professional-mechanic.jpg",
  },
  {
    id: 2,
    title: "Quality You Can Trust",
    subtitle: "Verified vendors, guaranteed satisfaction",
    description: "All our vendors are thoroughly vetted to ensure the highest quality of service",
    image: "/professional-home-service-worker-tools.jpg",
  },
  {
    id: 3,
    title: "Flexible Plans for Everyone",
    subtitle: "Choose the plan that fits your budget",
    description: "From basic to premium plans, we have options for every need and budget",
    image: "/happy-customer-receiving-service-at-home.jpg",
  },
]

export function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative h-[600px] overflow-hidden bg-gradient-to-r from-primary/10 to-secondary/10">
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-transform duration-500 ease-in-out ${
            index === currentSlide ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="container mx-auto px-4 h-full flex items-center">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center w-full">
              <div className="space-y-6">
                <div className="space-y-2">
                  <p className="text-primary font-semibold text-lg">{slide.subtitle}</p>
                  <h1 className="text-4xl lg:text-6xl font-bold text-foreground leading-tight">{slide.title}</h1>
                </div>
                <p className="text-xl text-muted-foreground max-w-lg">{slide.description}</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="text-lg px-8">
                    Explore Services
                  </Button>
                  <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent">
                    Learn More
                  </Button>
                </div>
              </div>
              <div className="relative">
                <img
                  src={slide.image || "/placeholder.svg"}
                  alt={slide.title}
                  className="w-full h-[400px] object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? "bg-primary" : "bg-background/50"
            }`}
          />
        ))}
      </div>
    </section>
  )
}
