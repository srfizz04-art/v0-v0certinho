import { Suspense } from "react"
import { createClient } from "@/lib/supabase/server"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Sparkles } from "@/lib/icons"

async function ResultsContent({
  searchParams,
}: { searchParams: { age?: string; interests?: string; preferences?: string } }) {
  const supabase = await createClient()
  const { age, interests, preferences } = searchParams

  // Build query based on quiz answers
  let query = supabase.from("products").select("*")

  // Filter by age range if provided
  if (age) {
    query = query.or(`age_range.ilike.%${age}%,age_range.ilike.%todos%`)
  }

  // Filter by subscription preference
  if (preferences === "subscription") {
    query = query.eq("is_subscription", true)
  } else if (preferences === "onetime") {
    query = query.eq("is_subscription", false)
  }

  // Filter by interests/themes if provided
  if (interests) {
    const interestList = interests.split(",")
    const themeFilters = interestList
      .map((interest) => {
        switch (interest) {
          case "dinosaurs":
            return "theme.ilike.%Dinossauros%"
          case "space":
            return "theme.ilike.%Espaço%"
          case "animals":
            return "theme.ilike.%Fazenda%"
          case "princesses":
            return "theme.ilike.%Princesas%"
          case "superheroes":
            return "theme.ilike.%Super-Heróis%"
          case "art":
            return "theme.ilike.%Arte%"
          case "ocean":
            return "theme.ilike.%Oceano%"
          default:
            return null
        }
      })
      .filter(Boolean)
      .join(",")

    if (themeFilters) {
      query = query.or(themeFilters)
    }
  }

  const { data: products } = await query.limit(6)

  return (
    <div className="container max-w-6xl py-12 md:py-16">
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" />
            Recomendações Personalizadas
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-balance">Encontramos as Caixinhas Perfeitas!</h1>
          <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
            Baseado nas suas respostas, selecionamos produtos que vão encantar seu filho.
          </p>
        </div>

        {products && products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                description={product.description}
                price={product.price}
                imageUrl={product.image_url}
                theme={product.theme}
                ageRange={product.age_range}
                isSubscription={product.is_subscription}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 space-y-4">
            <p className="text-muted-foreground">
              Não encontramos produtos que correspondam exatamente às suas preferências.
            </p>
            <Button asChild>
              <Link href="/produtos">Ver Todos os Produtos</Link>
            </Button>
          </div>
        )}

        <div className="text-center space-y-4 pt-8">
          <p className="text-muted-foreground">Não encontrou o que procurava?</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button variant="outline" asChild>
              <Link href="/quiz">Refazer Quiz</Link>
            </Button>
            <Button asChild>
              <Link href="/produtos">Ver Todos os Produtos</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default async function ResultadosPage({
  searchParams,
}: {
  searchParams: Promise<{ age?: string; interests?: string; preferences?: string }>
}) {
  const params = await searchParams

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="container py-12 text-center">
              <p className="text-muted-foreground">Carregando recomendações...</p>
            </div>
          }
        >
          <ResultsContent searchParams={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
