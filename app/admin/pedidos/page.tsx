import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { OrderStatusSelect } from "@/components/order-status-select"

export default async function AdminPedidosPage() {
  const supabase = await createClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    redirect("/auth/login")
  }

  const { data: profile } = await supabase.from("profiles").select("is_admin").eq("id", user.id).single()

  if (!profile?.is_admin) {
    redirect("/")
  }

  const { data: orders } = await supabase
    .from("orders")
    .select("*, profiles(full_name, email), order_items(*, products(name))")
    .order("created_at", { ascending: false })

  const getStatusBadge = (status: string) => {
    const statusMap: Record<string, { label: string; variant: "default" | "secondary" | "outline" }> = {
      pending: { label: "Pendente", variant: "secondary" },
      processing: { label: "Processando", variant: "default" },
      shipped: { label: "Enviado", variant: "default" },
      delivered: { label: "Entregue", variant: "outline" },
      cancelled: { label: "Cancelado", variant: "outline" },
    }
    const config = statusMap[status] || { label: status, variant: "outline" }
    return <Badge variant={config.variant}>{config.label}</Badge>
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-12 md:py-16">
        <div className="container max-w-6xl">
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-balance">Gerenciar Pedidos</h1>
                <p className="text-muted-foreground mt-2">{orders?.length || 0} pedidos no total</p>
              </div>
              <Button variant="outline" asChild className="bg-transparent">
                <Link href="/admin">Voltar</Link>
              </Button>
            </div>

            <div className="space-y-4">
              {orders?.map((order) => (
                <Card key={order.id}>
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-1">
                        <CardTitle className="text-lg">Pedido #{order.id.slice(0, 8)}</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          Cliente: {order.profiles?.full_name || "Sem nome"} ({order.profiles?.email})
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.created_at).toLocaleDateString("pt-BR", {
                            day: "2-digit",
                            month: "long",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      <div className="text-right space-y-2">
                        <p className="text-lg font-bold text-primary">
                          R$ {order.total_amount.toFixed(2).replace(".", ",")}
                        </p>
                        {getStatusBadge(order.status)}
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Itens do pedido:</p>
                      {order.order_items.map((item: any) => (
                        <div key={item.id} className="text-sm text-muted-foreground">
                          • {item.products.name} x{item.quantity} - R$ {item.price.toFixed(2).replace(".", ",")}
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 border-t">
                      <p className="text-sm">
                        <span className="font-medium">Endereço:</span> {order.shipping_address}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
