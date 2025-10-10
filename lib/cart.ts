// Client-side cart management using localStorage

export interface CartItem {
  productId: string
  name: string
  price: number
  imageUrl: string
  theme: string
  ageRange: string
  quantity: number
}

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return []
  const cart = localStorage.getItem("cart")
  return cart ? JSON.parse(cart) : []
}

export function addToCart(product: Omit<CartItem, "quantity">, quantity = 1): void {
  const cart = getCart()
  const existingItem = cart.find((item) => item.productId === product.productId)

  if (existingItem) {
    existingItem.quantity += quantity
  } else {
    cart.push({ ...product, quantity })
  }

  localStorage.setItem("cart", JSON.stringify(cart))
  window.dispatchEvent(new Event("cartUpdated"))
}

export function updateCartQuantity(productId: string, quantity: number): void {
  const cart = getCart()
  const item = cart.find((item) => item.productId === productId)

  if (item) {
    item.quantity = quantity
    if (item.quantity <= 0) {
      removeFromCart(productId)
    } else {
      localStorage.setItem("cart", JSON.stringify(cart))
      window.dispatchEvent(new Event("cartUpdated"))
    }
  }
}

export function removeFromCart(productId: string): void {
  const cart = getCart()
  const filteredCart = cart.filter((item) => item.productId !== productId)
  localStorage.setItem("cart", JSON.stringify(filteredCart))
  window.dispatchEvent(new Event("cartUpdated"))
}

export function clearCart(): void {
  localStorage.removeItem("cart")
  window.dispatchEvent(new Event("cartUpdated"))
}

export function getCartTotal(): number {
  const cart = getCart()
  return cart.reduce((total, item) => total + item.price * item.quantity, 0)
}

export function getCartCount(): number {
  const cart = getCart()
  return cart.reduce((total, item) => total + item.quantity, 0)
}
