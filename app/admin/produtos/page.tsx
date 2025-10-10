import { redirect } from "next/navigation"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductManagement } from "@/components/product-management"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default async function AdminProdutosPage() {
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

  const { data: products } = await supabase.from("products").select("*").order("created_at", { ascending: false })

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 py-12 md:py-16">
        <div className="container max-w-6xl">
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-balance">Gerenciar Produtos</h1>
                <p className="text-muted-foreground mt-2">{products?.length || 0} produtos cadastrados</p>
              </div>
              <Button variant="outline" asChild className="bg-transparent">
                <Link href="/admin">Voltar</Link>
              </Button>
            </div>

            <ProductManagement initialProducts={products || []} />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
