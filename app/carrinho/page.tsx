"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { CartItem } from "@/components/cart-item"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ShoppingBag } from "@/lib/icons"
import { useEffect, useState } from "react"
import { getCurrentUser, getCart } from "@/lib/local-storage"
import { getProducts, type Product } from "@/lib/mock-data"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"

interface CartItemWithProduct {
  id: string
  product_id: string
  quantity: number
  product: Product
}

export default function CarrinhoPage() {
  const [cartItems, setCartItems] = useState<CartItemWithProduct[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const user = getCurrentUser()

    if (!user) {
      toast({
        title: "Faça login para continuar",
        description: "Você precisa estar logado para acessar o carrinho.",
        variant: "destructive",
      })
      router.push("/auth/login")
      return
    }

    const cart = getCart(user.id)
    const products = getProducts()

    const itemsWithProducts = cart
      .map((item) => ({
        id: item.id,
        product_id: item.product_id,
        quantity: item.quantity,
        product: products.find((p) => p.id === item.product_id)!,
      }))
      .filter((item) => item.product)

    setCartItems(itemsWithProducts)
    setIsLoading(false)
  }, [router, toast])

  const refreshCart = () => {
    const user = getCurrentUser()
    if (!user) return

    const cart = getCart(user.id)
    const products = getProducts()

    const itemsWithProducts = cart
      .map((item) => ({
        id: item.id,
        product_id: item.product_id,
        quantity: item.quantity,
        product: products.find((p) => p.id === item.product_id)!,
      }))
      .filter((item) => item.product)

    setCartItems(itemsWithProducts)
  }

  const total = cartItems.reduce((sum, item) => {
    return sum + item.product.price * item.quantity
  }, 0)

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 py-12 md:py-16">
          <div className="container max-w-6xl">
            <p className="text-center">Carregando...</p>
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
        <div className="container max-w-6xl">
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-balance">Carrinho de Compras</h1>
              <p className="text-muted-foreground mt-2">
                {cartItems.length} {cartItems.length === 1 ? "item" : "itens"} no carrinho
              </p>
            </div>

            {cartItems.length > 0 ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                  {cartItems.map((item) => (
                    <CartItem
                      key={item.id}
                      id={item.id}
                      productId={item.product.id}
                      name={item.product.name}
                      price={item.product.price}
                      imageUrl={item.product.image_url}
                      quantity={item.quantity}
                      theme={item.product.theme}
                      onUpdate={refreshCart}
                    />
                  ))}
                </div>

                <div className="lg:col-span-1">
                  <Card className="sticky top-20">
                    <CardHeader>
                      <CardTitle>Resumo do Pedido</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Subtotal</span>
                          <span>R$ {total.toFixed(2).replace(".", ",")}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Frete</span>
                          <span className="text-green-600">Grátis</span>
                        </div>
                        <div className="border-t pt-2 flex justify-between font-bold text-lg">
                          <span>Total</span>
                          <span className="text-primary">R$ {total.toFixed(2).replace(".", ",")}</span>
                        </div>
                      </div>

                      <Button asChild className="w-full" size="lg">
                        <Link href="/checkout">Finalizar Compra</Link>
                      </Button>

                      <Button asChild variant="outline" className="w-full bg-transparent">
                        <Link href="/produtos">Continuar Comprando</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ) : (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-16 space-y-4">
                  <div className="rounded-full bg-muted p-6">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-semibold">Seu carrinho está vazio</h3>
                    <p className="text-muted-foreground">Adicione produtos para começar suas compras</p>
                  </div>
                  <Button asChild size="lg">
                    <Link href="/produtos">Ver Produtos</Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
