import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export interface Product {
  id: string
  name: string
  description: string
  price: number
  image_url: string
  theme: string
  age_range: string
  is_subscription: boolean
  stock_quantity: number
  created_at: string
}

export async function getProducts(): Promise<Product[]> {
  try {
    const products = await sql`
      SELECT * FROM products
      ORDER BY created_at DESC
    `
    return products as Product[]
  } catch (error) {
    console.error("[v0] Error fetching products:", error)
    return []
  }
}

export async function getProductById(id: string): Promise<Product | null> {
  try {
    const products = await sql`
      SELECT * FROM products
      WHERE id = ${id}
      LIMIT 1
    `
    return products.length > 0 ? (products[0] as Product) : null
  } catch (error) {
    console.error("[v0] Error fetching product by id:", error)
    return null
  }
}
