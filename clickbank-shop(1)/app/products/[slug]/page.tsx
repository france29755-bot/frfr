import { getProducts } from "@/lib/products"
import { ProductPageClient } from "./_components/ProductPageClient"

export function generateStaticParams() {
  const products = getProducts()
  return products.map((product) => ({
    slug: product.slug,
  }))
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  return <ProductPageClient slug={params.slug} />
}
