import { NextResponse } from "next/server"
import { getSession } from "@/lib/session"

// Get cart items (stored in session for now, could be moved to DB)
export async function GET() {
  try {
    const session = await getSession()

    if (!session.isLoggedIn) {
      return NextResponse.json({ error: "Não autenticado" }, { status: 401 })
    }

    // For simplicity, we'll use localStorage on client side
    // In production, you'd store cart in database
    return NextResponse.json({ cart: [] })
  } catch (error) {
    console.error("Error fetching cart:", error)
    return NextResponse.json({ error: "Erro ao buscar carrinho" }, { status: 500 })
  }
}
