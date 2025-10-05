"use client"

import { notFound } from "next/navigation"
import { getProductBySlug } from "@/lib/products"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { StickyBuyButton } from "@/components/sticky-buy-button"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Star, Check, ShoppingCart, ExternalLink } from "lucide-react"

interface ProductPageClientProps {
  slug: string
}

export function ProductPageClient({ slug }: ProductPageClientProps) {
  const product = getProductBySlug(slug)

  if (!product) {
    notFound()
  }

  const handleBuyClick = () => {
    window.open(product.hopelink, "_blank", "noopener,noreferrer")
  }

  return (
    <>
      <Header />
      <StickyBuyButton hopelink={product.hopelink} price={product.price} productName={product.name} position="right" />

      <main className="container py-8 md:py-12">
        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <div className="aspect-video overflow-hidden rounded-lg bg-muted">
            <img
              src={product.imageUrl || "/placeholder.svg"}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="mb-4">
              <span className="inline-block rounded-full bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
                {product.category}
              </span>
            </div>
            <h1 className="mb-4 text-4xl md:text-5xl font-bold text-balance">{product.name}</h1>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating) ? "fill-accent text-accent" : "text-muted-foreground"
                    }`}
                  />
                ))}
              </div>
              <span className="text-lg font-semibold">{product.rating}</span>
              <span className="text-muted-foreground">({product.reviewCount} reviews)</span>
            </div>
            <p className="mb-6 text-lg text-muted-foreground text-pretty">{product.shortDescription}</p>
            <div className="mb-6">
              <span className="text-4xl font-bold text-primary">${product.price}</span>
            </div>
            <Button size="lg" onClick={handleBuyClick} className="gap-2">
              <ShoppingCart className="h-5 w-5" />
              Buy Now
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <section>
              <h2 className="text-3xl font-bold mb-4">About This Product</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">{product.longDescription}</p>
            </section>

            {/* Benefits */}
            <section>
              <h2 className="text-3xl font-bold mb-6">What You'll Get</h2>
              <div className="grid gap-4">
                {product.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="rounded-full bg-accent/10 p-1 mt-1">
                      <Check className="h-5 w-5 text-accent" />
                    </div>
                    <p className="text-lg">{benefit}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Features */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Key Features</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {product.features.map((feature, index) => (
                  <Card key={index}>
                    <CardContent className="p-4 flex items-start gap-3">
                      <div className="rounded-full bg-primary/10 p-1 mt-1">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <p className="font-medium">{feature}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Tutorial */}
            {product.tutorial && (
              <section>
                <h2 className="text-3xl font-bold mb-6">{product.tutorial.title}</h2>
                <div className="space-y-6">
                  {product.tutorial.steps.map((step, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                        <p className="text-muted-foreground">{step.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}

            {/* Testimonials */}
            <section>
              <h2 className="text-3xl font-bold mb-6">What Our Customers Say</h2>
              <div className="space-y-6">
                {product.testimonials.map((testimonial, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="mb-3 flex items-center gap-1">
                        {Array.from({ length: testimonial.rating }).map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                        ))}
                      </div>
                      <p className="mb-4 text-lg leading-relaxed">"{testimonial.content}"</p>
                      <div>
                        <p className="font-semibold">{testimonial.name}</p>
                        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* FAQ */}
            <section>
              <h2 className="text-3xl font-bold mb-6">Frequently Asked Questions</h2>
              <Accordion type="single" collapsible className="w-full">
                {product.faq.map((item, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left text-lg">{item.question}</AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">{item.answer}</AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>

            {/* Final CTA */}
            <section className="rounded-lg bg-accent/10 p-8 text-center">
              <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Join thousands of satisfied customers and transform your life today
              </p>
              <Button size="lg" onClick={handleBuyClick} className="gap-2">
                <ShoppingCart className="h-5 w-5" />
                Buy Now for ${product.price}
                <ExternalLink className="h-4 w-4" />
              </Button>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-20">
              <CardContent className="p-6 space-y-6">
                <div>
                  <h3 className="font-semibold mb-2">Price</h3>
                  <p className="text-3xl font-bold text-primary">${product.price}</p>
                </div>
                <Button size="lg" onClick={handleBuyClick} className="w-full gap-2">
                  <ShoppingCart className="h-5 w-5" />
                  Buy Now
                  <ExternalLink className="h-4 w-4" />
                </Button>
                <div className="space-y-3 pt-4 border-t">
                  <div className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent mt-0.5" />
                    <p className="text-sm">Instant digital access</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent mt-0.5" />
                    <p className="text-sm">Money-back guarantee</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent mt-0.5" />
                    <p className="text-sm">Secure payment via ClickBank</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <Check className="h-5 w-5 text-accent mt-0.5" />
                    <p className="text-sm">24/7 customer support</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
