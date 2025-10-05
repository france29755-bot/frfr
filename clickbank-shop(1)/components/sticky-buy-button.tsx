"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ShoppingCart, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"

interface StickyBuyButtonProps {
  hopelink: string
  price: number
  productName: string
  position?: "left" | "right"
}

export function StickyBuyButton({ hopelink, price, productName, position = "right" }: StickyBuyButtonProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button after scrolling 300px
      if (window.scrollY > 300) {
        setIsVisible(true)
      } else {
        setIsVisible(false)
      }
    }

    window.addEventListener("scroll", toggleVisibility)
    return () => window.removeEventListener("scroll", toggleVisibility)
  }, [])

  const handleClick = () => {
    window.open(hopelink, "_blank", "noopener,noreferrer")
  }

  return (
    <div
      className={cn(
        "fixed top-1/2 -translate-y-1/2 z-50 transition-all duration-300",
        position === "left" ? "left-4" : "right-4",
        isVisible ? "opacity-100 translate-x-0" : "opacity-0",
        position === "left" ? "-translate-x-full" : "translate-x-full",
      )}
    >
      <div className="flex flex-col gap-2">
        <Button
          onClick={handleClick}
          size="lg"
          className="shadow-lg hover:shadow-xl transition-shadow flex-col h-auto py-4 px-6 gap-2"
        >
          <ShoppingCart className="h-6 w-6" />
          <span className="text-lg font-bold">${price}</span>
          <span className="text-xs">Buy Now</span>
        </Button>

        {/* Mobile-friendly bottom button */}
        <div className="md:hidden fixed bottom-4 left-4 right-4 z-50">
          <Button onClick={handleClick} size="lg" className="w-full shadow-lg hover:shadow-xl transition-shadow gap-2">
            <ShoppingCart className="h-5 w-5" />
            <span className="font-bold">Buy Now - ${price}</span>
            <ExternalLink className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
