import { getProducts, getFeaturedProducts, getProductCategories } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Sparkles } from "lucide-react"

export default function HomePage() {
  const featuredProducts = getFeaturedProducts()
  const allProducts = getProducts()
  const categories = getProductCategories()

  return (
    <>
      <Header />
      <main>
        {/* Hero Section */}
        <section className="container py-20 md:py-28">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-2 text-sm font-medium text-accent">
              <Sparkles className="h-4 w-4" />
              <span>Curated Digital Products</span>
            </div>
            <h1 className="mb-6 text-4xl md:text-6xl font-bold tracking-tight text-balance">
              Transform Your Life with Premium Digital Products
            </h1>
            <p className="mb-8 text-lg md:text-xl text-muted-foreground text-pretty">
              Discover hand-picked courses, programs, and guides to help you achieve your goals in health, business, and
              personal growth.
            </p>
            <Button size="lg" asChild>
              <a href="#featured">Explore Products</a>
            </Button>
          </div>
        </section>

        {/* Featured Products */}
        <section id="featured" className="container py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
            <p className="text-muted-foreground">Our most popular and highly-rated products</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Categories */}
        <section id="categories" className="container py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">Shop by Category</h2>
            <p className="text-muted-foreground">Find products in your area of interest</p>
          </div>
          <div className="flex flex-wrap gap-3 mb-12">
            {categories.map((category) => (
              <Button key={category} variant="outline" size="lg">
                {category}
              </Button>
            ))}
          </div>
        </section>

        {/* All Products */}
        <section className="container py-12">
          <div className="mb-8">
            <h2 className="text-3xl font-bold mb-2">All Products</h2>
            <p className="text-muted-foreground">Browse our complete collection</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {allProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
