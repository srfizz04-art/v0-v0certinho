"use client"

import { Button } from "@/components/ui/button"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { ShoppingCart } from "@/lib/icons"

interface AddToCartButtonProps {
  productId: string
  productName: string
}

export function AddToCartButton({ productId, productName }: AddToCartButtonProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleAddToCart = async () => {
    setIsLoading(true)
    const supabase = createClient()

    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      router.push("/auth/login")
      return
    }

    try {
      // Check if item already exists in cart
      const { data: existingItem } = await supabase
        .from("cart")
        .select("*")
        .eq("user_id", user.id)
        .eq("product_id", productId)
        .single()

      if (existingItem) {
        // Update quantity
        await supabase
          .from("cart")
          .update({ quantity: existingItem.quantity + 1 })
          .eq("id", existingItem.id)
      } else {
        // Insert new item
        await supabase.from("cart").insert({
          user_id: user.id,
          product_id: productId,
          quantity: 1,
        })
      }

      router.push("/carrinho")
    } catch (error) {
      console.error("[v0] Error adding to cart:", error)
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
