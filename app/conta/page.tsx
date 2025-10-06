import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { User, Package, CreditCard, Settings } from "@/lib/icons"
import Link from "next/link"

export default async function ContaPage() {
  const supabase = await createClient()

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("*").eq("id", user.id).single()

  const { data: orders } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false })
    .limit(5)

  const { data: subscriptions } = await supabase
    .from("subscriptions")
    .select("*, products(*)")
    .eq("user_id", user.id)
    .eq("status", "active")

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-12 md:py-16">
        <div className="container max-w-6xl">
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-balance">Minha Conta</h1>
              <p className="text-muted-foreground mt-2">Gerencie suas informações e pedidos</p>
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
                  <p className="text-sm text-muted-foreground mb-3">{profile?.full_name || "Sem nome"}</p>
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
                  <p className="text-sm text-muted-foreground mb-3">{orders?.length || 0} pedidos</p>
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
                  <p className="text-sm text-muted-foreground mb-3">{subscriptions?.length || 0} ativas</p>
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

            {orders && orders.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle>Pedidos Recentes</CardTitle>
                  <CardDescription>Seus últimos pedidos</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {orders.map((order) => (
                      <div key={order.id} className="flex items-center justify-between border-b pb-4 last:border-0">
                        <div>
                          <p className="font-medium">Pedido #{order.id.slice(0, 8)}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(order.created_at).toLocaleDateString("pt-BR")}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">R$ {order.total_amount.toFixed(2).replace(".", ",")}</p>
                          <p className="text-sm text-muted-foreground capitalize">{order.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
