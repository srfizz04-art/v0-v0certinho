"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Package, CreditCard, Settings } from "@/lib/icons"
import Link from "next/link"
import { useEffect, useState } from "react"
import { getCurrentUser } from "@/lib/local-storage"
import { useRouter } from "next/navigation"
import { LogoutButton } from "@/components/logout-button"

export default function ContaPage() {
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const currentUser = getCurrentUser()

    if (!currentUser) {
      router.push("/auth/login")
      return
    }

    setUser(currentUser)
    setIsLoading(false)
  }, [router])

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
            <div className="flex justify-between items-start">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-balance">Minha Conta</h1>
                <p className="text-muted-foreground mt-2">Gerencie suas informações e pedidos</p>
              </div>
              <LogoutButton />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-primary/10 p-2">
                      <User className="h-5 w-5 text-primary" />
                    </div>
                    <CardTitle className="text-base">Perfil</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">{user?.full_name || "Usuário"}</p>
                  <p className="text-xs text-muted-foreground mb-3">{user?.email}</p>
                  <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                    <Link href="/conta/perfil">Editar Perfil</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-secondary/20 p-2">
                      <Package className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base">Pedidos</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">0 pedidos</p>
                  <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                    <Link href="/conta/pedidos">Ver Pedidos</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-accent/20 p-2">
                      <CreditCard className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base">Assinaturas</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">0 ativas</p>
                  <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                    <Link href="/conta/assinaturas">Gerenciar</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="hover:shadow-md transition-shadow">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-full bg-muted p-2">
                      <Settings className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-base">Configurações</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-3">Preferências</p>
                  <Button variant="outline" size="sm" asChild className="w-full bg-transparent">
                    <Link href="/conta/configuracoes">Acessar</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Bem-vindo de volta!</CardTitle>
                <CardDescription>Explore nossos produtos e faça seus pedidos</CardDescription>
              </CardHeader>
              <CardContent>
                <Button asChild size="lg">
                  <Link href="/produtos">Ver Produtos</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
