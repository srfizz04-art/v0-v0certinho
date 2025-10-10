export interface User {
  id: string
  email: string
  full_name: string
  created_at: string
}

export interface CartItem {
  id: string
  user_id: string
  product_id: string
  quantity: number
  created_at: string
}

// Auth functions
export function getUsers(): User[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem("caixinha-users")
  return stored ? JSON.parse(stored) : []
}

export function saveUsers(users: User[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem("caixinha-users", JSON.stringify(users))
}

export function registerUser(email: string, password: string, fullName: string): User | null {
  const users = getUsers()

  if (users.find((u) => u.email === email)) {
    return null // User already exists
  }

  const newUser: User = {
    id: Date.now().toString(),
    email,
    full_name: fullName,
    created_at: new Date().toISOString(),
  }

  users.push(newUser)
  saveUsers(users)

  // Save password separately (in real app, this would be hashed)
  const passwords = getPasswords()
  passwords[email] = password
  savePasswords(passwords)

  return newUser
}

export function loginUser(email: string, password: string): User | null {
  const users = getUsers()
  const passwords = getPasswords()

  if (passwords[email] !== password) {
    return null // Invalid credentials
  }

  const user = users.find((u) => u.email === email)
  return user || null
}

export function getCurrentUser(): User | null {
  if (typeof window === "undefined") return null
  const stored = localStorage.getItem("caixinha-current-user")
  return stored ? JSON.parse(stored) : null
}

export function setCurrentUser(user: User | null): void {
  if (typeof window === "undefined") return
  if (user) {
    localStorage.setItem("caixinha-current-user", JSON.stringify(user))
  } else {
    localStorage.removeItem("caixinha-current-user")
  }
}

function getPasswords(): Record<string, string> {
  if (typeof window === "undefined") return {}
  const stored = localStorage.getItem("caixinha-passwords")
  return stored ? JSON.parse(stored) : {}
}

function savePasswords(passwords: Record<string, string>): void {
  if (typeof window === "undefined") return
  localStorage.setItem("caixinha-passwords", JSON.stringify(passwords))
}

// Cart functions
export function getCart(userId: string): CartItem[] {
  if (typeof window === "undefined") return []
  const stored = localStorage.getItem(`caixinha-cart-${userId}`)
  return stored ? JSON.parse(stored) : []
}

export function saveCart(userId: string, cart: CartItem[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(`caixinha-cart-${userId}`, JSON.stringify(cart))
}

export function addToCart(userId: string, productId: string): void {
  const cart = getCart(userId)
  const existingItem = cart.find((item) => item.product_id === productId)

  if (existingItem) {
    existingItem.quantity += 1
  } else {
    cart.push({
      id: Date.now().toString(),
      user_id: userId,
      product_id: productId,
      quantity: 1,
      created_at: new Date().toISOString(),
    })
  }

  saveCart(userId, cart)
}

export function updateCartQuantity(userId: string, cartItemId: string, quantity: number): void {
  const cart = getCart(userId)
  const item = cart.find((i) => i.id === cartItemId)

  if (item) {
    item.quantity = quantity
    saveCart(userId, cart)
  }
}

export function removeFromCart(userId: string, cartItemId: string): void {
  const cart = getCart(userId)
  const filtered = cart.filter((i) => i.id !== cartItemId)
  saveCart(userId, filtered)
}

export function clearCart(userId: string): void {
  saveCart(userId, [])
}
