"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"

export function VendorFilters() {
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [selectedRatings, setSelectedRatings] = useState<string[]>([])
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])

  const ratings = [
    { id: "4.5+", label: "4.5+ Stars", count: 45 },
    { id: "4.0+", label: "4.0+ Stars", count: 78 },
    { id: "3.5+", label: "3.5+ Stars", count: 92 },
  ]

  const features = [
    { id: "same-day", label: "Same Day Service", count: 32 },
    { id: "eco-friendly", label: "Eco-Friendly", count: 28 },
    { id: "certified", label: "Certified Technicians", count: 56 },
    { id: "insurance", label: "Insurance Covered", count: 41 },
    { id: "24x7", label: "24/7 Support", count: 23 },
  ]

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Price Range</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Slider value={priceRange} onValueChange={setPriceRange} max={2000} min={0} step={50} className="w-full" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Rating</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {ratings.map((rating) => (
            <div key={rating.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={rating.id}
                  checked={selectedRatings.includes(rating.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedRatings([...selectedRatings, rating.id])
                    } else {
                      setSelectedRatings(selectedRatings.filter((r) => r !== rating.id))
                    }
                  }}
                />
                <label htmlFor={rating.id} className="text-sm cursor-pointer">
                  {rating.label}
                </label>
              </div>
              <Badge variant="secondary" className="text-xs">
                {rating.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Features</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {features.map((feature) => (
            <div key={feature.id} className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id={feature.id}
                  checked={selectedFeatures.includes(feature.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setSelectedFeatures([...selectedFeatures, feature.id])
                    } else {
                      setSelectedFeatures(selectedFeatures.filter((f) => f !== feature.id))
                    }
                  }}
                />
                <label htmlFor={feature.id} className="text-sm cursor-pointer">
                  {feature.label}
                </label>
              </div>
              <Badge variant="secondary" className="text-xs">
                {feature.count}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
