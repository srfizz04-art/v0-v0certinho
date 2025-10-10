import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { notFound } from "next/navigation"
import { Package, Truck, Shield } from "@/lib/icons"
import Link from "next/link"
import { AddToCartButton } from "@/components/add-to-cart-button"
import { prisma } from "@/lib/prisma"

async function getProduct(id: string) {
  try {
    const product = await prisma.product.findUnique({
      where: { id },
    })
    return product
  } catch (error) {
    console.error("Error fetching product:", error)
    return null
  }
}

export default async function ProdutoPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await getProduct(id)

  if (!product) {
    notFound()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-12 md:py-16">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <div className="relative aspect-square overflow-hidden rounded-lg bg-muted">
              <Image
                src={product.imageUrl || "/placeholder.svg"}
                alt={product.name}
                fill
                unoptimized
                className="object-cover"
                priority
              />
              {product.isSubscription && (
                <Badge className="absolute top-4 right-4 bg-secondary text-secondary-foreground">Assinatura</Badge>
              )}
            </div>

            <div className="space-y-6">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-balance mb-2">{product.name}</h1>
                <div className="flex gap-2 flex-wrap mb-4">
                  <Badge variant="outline">{product.theme}</Badge>
                  <Badge variant="outline">{product.ageRange}</Badge>
                </div>
                <p className="text-3xl font-bold text-primary">
                  R$ {product.price.toFixed(2).replace(".", ",")}
                  {product.isSubscription && <span className="text-lg font-normal text-muted-foreground">/mês</span>}
                </p>
              </div>

              <p className="text-lg text-muted-foreground text-pretty">{product.description}</p>

              <div className="space-y-3">
                <AddToCartButton
                  productId={product.id}
                  productName={product.name}
                  productPrice={product.price}
                  productImage={product.imageUrl}
                  productTheme={product.theme}
                  productAgeRange={product.ageRange}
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
                  {product.isSubscription && (
                    <div className="mt-4 p-4 bg-muted rounded-lg">
                      <p className="font-medium mb-2">Como funciona a assinatura:</p>
                      <ul className="space-y-1 text-sm text-muted-foreground">
                        <li>• Receba uma caixa surpresa todo mês</li>
                        <li>• Temas variados e sempre novos</li>
                        <li>• Cancele quando quiser, sem compromisso</li>
                        <li>• Frete grátis em todas as entregas</li>
                      </ul>
                    </div>
                  )}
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
