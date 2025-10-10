"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ShoppingCart } from "@/lib/icons"
import { addToCart } from "@/lib/cart"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/lib/auth-context"

interface AddToCartButtonProps {
  productId: string
  productName: string
  productPrice: number
  productImage: string
  productTheme: string
  productAgeRange: string
}

export function AddToCartButton({
  productId,
  productName,
  productPrice,
  productImage,
  productTheme,
  productAgeRange,
}: AddToCartButtonProps) {
  const router = useRouter()
  const { user } = useAuth()
  const { toast } = useToast()
  const [isLoading, setIsLoading] = useState(false)

  const handleAddToCart = async () => {
    if (!user) {
      toast({
        title: "Faça login para continuar",
        description: "Você precisa estar logado para adicionar produtos ao carrinho",
        variant: "destructive",
      })
      router.push("/auth/login")
      return
    }

    setIsLoading(true)

    try {
      addToCart(
        {
          productId,
          name: productName,
          price: productPrice,
          imageUrl: productImage,
          theme: productTheme,
          ageRange: productAgeRange,
        },
        1,
      )

      toast({
        title: "Produto adicionado!",
        description: `${productName} foi adicionado ao carrinho`,
      })

      router.push("/carrinho")
    } catch (error) {
      toast({
        title: "Erro ao adicionar",
        description: "Tente novamente",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Button size="lg" onClick={handleAddToCart} disabled={isLoading} className="w-full md:w-auto">
      <ShoppingCart className="h-5 w-5 mr-2" />
      {isLoading ? "Adicionando..." : "Adicionar ao Carrinho"}
    </Button>
  )
}
