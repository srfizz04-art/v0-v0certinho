"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ShoppingCart } from "@/lib/icons"
import { getCurrentUser, addToCart } from "@/lib/local-storage"
import { useToast } from "@/hooks/use-toast"

interface AddToCartButtonProps {
  productId: string
  productName: string
}

export function AddToCartButton({ productId, productName }: AddToCartButtonProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const { toast } = useToast()

  const handleAddToCart = async () => {
    setIsLoading(true)

    const user = getCurrentUser()

    if (!user) {
      toast({
        title: "Faça login para continuar",
        description: "Você precisa estar logado para adicionar itens ao carrinho.",
        variant: "destructive",
      })
      router.push("/auth/login")
      return
    }

    addToCart(user.id, productId)

    toast({
      title: "Produto adicionado!",
      description: `${productName} foi adicionado ao seu carrinho.`,
    })

    setIsLoading(false)
    router.push("/carrinho")
  }

  return (
    <Button size="lg" onClick={handleAddToCart} disabled={isLoading} className="w-full md:w-auto">
      <ShoppingCart className="h-5 w-5 mr-2" />
      {isLoading ? "Adicionando..." : "Adicionar ao Carrinho"}
    </Button>
  )
}
