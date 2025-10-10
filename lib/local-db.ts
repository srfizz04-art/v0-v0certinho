// Sistema de banco de dados local usando localStorage
// Simula um banco de dados completo no navegador

export interface User {
  id: string
  name: string
  email: string
  password: string
  phone: string
  address: string
  isAdmin: boolean
  createdAt: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image: string
  category: string
  stock: number
  createdAt: string
}

export interface CartItem {
  productId: string
  quantity: number
}

export interface Order {
  id: string
  userId: string
  items: Array<{
    productId: string
    productName: string
    quantity: number
    price: number
  }>
  total: number
  status: "pending" | "processing" | "completed" | "cancelled"
  shippingAddress: string
  paymentMethod: string
  createdAt: string
}

// Inicializar dados padrão
const initializeData = () => {
  if (typeof window === "undefined") return

  // Inicializar usuários se não existirem
  if (!localStorage.getItem("users")) {
    const defaultUsers: User[] = [
      {
        id: "1",
        name: "Admin",
        email: "admin@caixinhadedengo.com",
        password: "admin123", // Em produção, use hash
        phone: "(11) 99999-9999",
        address: "Rua Admin, 123",
        isAdmin: true,
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem("users", JSON.stringify(defaultUsers))
  }

  // Inicializar produtos se não existirem
  if (!localStorage.getItem("products")) {
    const defaultProducts: Product[] = [
      {
        id: "1",
        name: "Caixa Romântica",
        description: "Caixa especial com chocolates e flores",
        price: 89.9,
        image: "/romantic-gift-box-with-chocolates-and-flowers.jpg",
        category: "Romântico",
        stock: 50,
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        name: "Caixa Aniversário",
        description: "Celebre com estilo com nossa caixa de aniversário",
        price: 79.9,
        image: "/birthday-gift-box-with-balloons-and-treats.jpg",
        category: "Aniversário",
        stock: 30,
        createdAt: new Date().toISOString(),
      },
      {
        id: "3",
        name: "Caixa Amizade",
        description: "Demonstre carinho com nossa caixa especial",
        price: 69.9,
        image: "/friendship-gift-box-with-colorful-items.jpg",
        category: "Amizade",
        stock: 40,
        createdAt: new Date().toISOString(),
      },
      {
        id: "4",
        name: "Caixa Luxo",
        description: "Nossa caixa mais premium com itens exclusivos",
        price: 149.9,
        image: "/luxury-gift-box-with-premium-items.jpg",
        category: "Premium",
        stock: 20,
        createdAt: new Date().toISOString(),
      },
      {
        id: "5",
        name: "Caixa Dia das Mães",
        description: "Homenageie sua mãe com carinho",
        price: 99.9,
        image: "/mothers-day-gift-box-with-flowers.jpg",
        category: "Especial",
        stock: 35,
        createdAt: new Date().toISOString(),
      },
      {
        id: "6",
        name: "Caixa Personalizada",
        description: "Monte sua caixa do seu jeito",
        price: 119.9,
        image: "/customizable-gift-box.jpg",
        category: "Personalizado",
        stock: 25,
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem("products", JSON.stringify(defaultProducts))
  }

  // Inicializar pedidos se não existirem
  if (!localStorage.getItem("orders")) {
    localStorage.setItem("orders", JSON.stringify([]))
  }
}

// Funções de usuário
export const userDB = {
  getAll: (): User[] => {
    initializeData()
    const users = localStorage.getItem("users")
    return users ? JSON.parse(users) : []
  },

  getById: (id: string): User | null => {
    const users = userDB.getAll()
    return users.find((u) => u.id === id) || null
  },

  getByEmail: (email: string): User | null => {
    const users = userDB.getAll()
    return users.find((u) => u.email === email) || null
  },

  create: (userData: Omit<User, "id" | "createdAt">): User => {
    const users = userDB.getAll()
    const newUser: User = {
      ...userData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    users.push(newUser)
    localStorage.setItem("users", JSON.stringify(users))
    return newUser
  },

  update: (id: string, userData: Partial<User>): User | null => {
    const users = userDB.getAll()
    const index = users.findIndex((u) => u.id === id)
    if (index === -1) return null

    users[index] = { ...users[index], ...userData }
    localStorage.setItem("users", JSON.stringify(users))
    return users[index]
  },
}

// Funções de produto
export const productDB = {
  getAll: (): Product[] => {
    initializeData()
    const products = localStorage.getItem("products")
    return products ? JSON.parse(products) : []
  },

  getById: (id: string): Product | null => {
    const products = productDB.getAll()
    return products.find((p) => p.id === id) || null
  },

  create: (productData: Omit<Product, "id" | "createdAt">): Product => {
    const products = productDB.getAll()
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    products.push(newProduct)
    localStorage.setItem("products", JSON.stringify(products))
    return newProduct
  },

  update: (id: string, productData: Partial<Product>): Product | null => {
    const products = productDB.getAll()
    const index = products.findIndex((p) => p.id === id)
    if (index === -1) return null

    products[index] = { ...products[index], ...productData }
    localStorage.setItem("products", JSON.stringify(products))
    return products[index]
  },

  delete: (id: string): boolean => {
    const products = productDB.getAll()
    const filtered = products.filter((p) => p.id !== id)
    if (filtered.length === products.length) return false

    localStorage.setItem("products", JSON.stringify(filtered))
    return true
  },

  updateStock: (id: string, quantity: number): boolean => {
    const product = productDB.getById(id)
    if (!product || product.stock < quantity) return false

    return productDB.update(id, { stock: product.stock - quantity }) !== null
  },
}

// Funções de carrinho
export const cartDB = {
  get: (userId: string): CartItem[] => {
    const cart = localStorage.getItem(`cart_${userId}`)
    return cart ? JSON.parse(cart) : []
  },

  add: (userId: string, productId: string, quantity = 1): void => {
    const cart = cartDB.get(userId)
    const existingItem = cart.find((item) => item.productId === productId)

    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cart.push({ productId, quantity })
    }

    localStorage.setItem(`cart_${userId}`, JSON.stringify(cart))
  },

  update: (userId: string, productId: string, quantity: number): void => {
    const cart = cartDB.get(userId)
    const item = cart.find((item) => item.productId === productId)

    if (item) {
      item.quantity = quantity
      localStorage.setItem(`cart_${userId}`, JSON.stringify(cart))
    }
  },

  remove: (userId: string, productId: string): void => {
    const cart = cartDB.get(userId)
    const filtered = cart.filter((item) => item.productId !== productId)
    localStorage.setItem(`cart_${userId}`, JSON.stringify(filtered))
  },

  clear: (userId: string): void => {
    localStorage.removeItem(`cart_${userId}`)
  },
}

// Funções de pedido
export const orderDB = {
  getAll: (): Order[] => {
    initializeData()
    const orders = localStorage.getItem("orders")
    return orders ? JSON.parse(orders) : []
  },

  getById: (id: string): Order | null => {
    const orders = orderDB.getAll()
    return orders.find((o) => o.id === id) || null
  },

  getByUserId: (userId: string): Order[] => {
    const orders = orderDB.getAll()
    return orders.filter((o) => o.userId === userId)
  },

  create: (orderData: Omit<Order, "id" | "createdAt">): Order => {
    const orders = orderDB.getAll()
    const newOrder: Order = {
      ...orderData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    }
    orders.push(newOrder)
    localStorage.setItem("orders", JSON.stringify(orders))

    // Atualizar estoque dos produtos
    orderData.items.forEach((item) => {
      productDB.updateStock(item.productId, item.quantity)
    })

    return newOrder
  },

  updateStatus: (id: string, status: Order["status"]): Order | null => {
    const orders = orderDB.getAll()
    const index = orders.findIndex((o) => o.id === id)
    if (index === -1) return null

    orders[index].status = status
    localStorage.setItem("orders", JSON.stringify(orders))
    return orders[index]
  },
}

// Função de autenticação
export const authDB = {
  login: (email: string, password: string): User | null => {
    const user = userDB.getByEmail(email)
    if (!user || user.password !== password) return null
    return user
  },

  register: (userData: Omit<User, "id" | "createdAt" | "isAdmin">): User | null => {
    const existing = userDB.getByEmail(userData.email)
    if (existing) return null

    return userDB.create({ ...userData, isAdmin: false })
  },

  getCurrentUser: (): User | null => {
    const userId = localStorage.getItem("currentUserId")
    if (!userId) return null
    return userDB.getById(userId)
  },

  setCurrentUser: (userId: string): void => {
    localStorage.setItem("currentUserId", userId)
  },

  logout: (): void => {
    localStorage.removeItem("currentUserId")
  },
}

// Inicializar dados ao carregar
if (typeof window !== "undefined") {
  initializeData()
}
