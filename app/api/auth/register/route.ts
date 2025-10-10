import { type NextRequest, NextResponse } from "next/server"
import { createUser } from "@/lib/auth"
import { getSession } from "@/lib/session"

export async function POST(request: NextRequest) {
  try {
    const { email, password, name, phone, address } = await request.json()

    if (!email || !password || !name) {
      return NextResponse.json({ error: "Email, senha e nome são obrigatórios" }, { status: 400 })
    }

    const user = await createUser({
      email,
      password,
      name,
      phone,
      address,
    })

    // Create session
    const session = await getSession()
    session.userId = user.id
    session.email = user.email
    session.name = user.name
    session.isAdmin = user.isAdmin
    session.isLoggedIn = true
    await session.save()

    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        isAdmin: user.isAdmin,
      },
    })
  } catch (error: any) {
    console.error("Registration error:", error)

    if (error.code === "P2002") {
      return NextResponse.json({ error: "Este email já está cadastrado" }, { status: 400 })
    }

    return NextResponse.json({ error: "Erro ao criar conta" }, { status: 500 })
  }
}
