"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { Package, Truck, Shield } from "@/lib/icons"
import Link from "next/link"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { productDB } from "@/lib/local-db"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"

export default function ProdutoPage() {
  const params = useParams()
  const id = params.id as string
  const [product, setProduct] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = () => {
      const foundProduct = productDB.getById(id)
      setProduct(foundProduct)
      setLoading(false)
    }

    fetchProduct()
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <p className="text-muted-foreground">Carregando...</p>
        </main>
        <Footer />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center space-y-4">
            <p className="text-muted-foreground">Produto não encontrado</p>
            <Button asChild>
              <Link href="/produtos">Ver Todos os Produtos</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-12 md:py-16">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
              <Image
                src={product.image || "/placeholder.svg"}
                alt={product.name}
                fill
                unoptimized
                className="object-cover"
                priority
              />
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-balance mb-2">{product.name}</h1>
                <div className="flex gap-2 flex-wrap mb-4">
                  <Badge variant="outline">{product.category}</Badge>
                </div>
                <p className="text-3xl font-bold text-primary">R$ {product.price.toFixed(2).replace(".", ",")}</p>
              </div>

              <p className="text-lg text-muted-foreground text-pretty">{product.description}</p>

              <div className="space-y-3">
                <AddToCartButton
                  productId={product.id}
                  productName={product.name}
                  productPrice={product.price}
                  productImage={product.image}
                />
                <Button size="lg" variant="outline" className="w-full bg-transparent" asChild>
                  <Link href="/quiz">Fazer Quiz para Recomendação</Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 gap-4 pt-6 border-t">
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-primary/10 p-2">
                    <Package className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">
                      {product.stock > 0 ? `${product.stock} unidades disponíveis` : "Estoque Disponível"}
                    </p>
                    <p className="text-sm text-muted-foreground">Pronto para envio</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-secondary/20 p-2">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">Entrega Rápida</p>
                    <p className="text-sm text-muted-foreground">Receba em até 7 dias úteis</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-full bg-accent/20 p-2">
                    <Shield className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium">Compra Segura</p>
                    <p className="text-sm text-muted-foreground">Seus dados estão protegidos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <Card>
              <CardContent className="p-6 md:p-8">
                <h2 className="text-2xl font-bold mb-4">Sobre este produto</h2>
                <div className="prose prose-sm max-w-none">
                  <p className="text-muted-foreground text-pretty">
                    Cada caixinha é cuidadosamente preparada com produtos de qualidade, pensados para estimular o
                    desenvolvimento, criatividade e diversão das crianças. Nossos produtos são selecionados por
                    especialistas em desenvolvimento infantil.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
