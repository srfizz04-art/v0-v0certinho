import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"
import { Sparkles, Gift, Heart, Star } from "@/lib/icons"

const mockProducts = [
  {
    id: "1",
    name: "Caixinha Dinossauros",
    description: "Explore o mundo pré-histórico com dinossauros incríveis e atividades educativas",
    price: 89.9,
    image_url: "/dinosaur-toys-box.jpg",
    theme: "Dinossauros",
    age_range: "3-8 anos",
    is_subscription: false,
  },
  {
    id: "2",
    name: "Caixinha Espaço",
    description: "Viaje pelo universo com planetas, foguetes e astronautas",
    price: 89.9,
    image_url: "/space-toys-kids.jpg",
    theme: "Espaço",
    age_range: "4-10 anos",
    is_subscription: false,
  },
  {
    id: "3",
    name: "Caixinha Fazenda",
    description: "Conheça os animais da fazenda e aprenda sobre a vida no campo",
    price: 79.9,
    image_url: "/farm-animals-toys.jpg",
    theme: "Fazenda",
    age_range: "2-6 anos",
    is_subscription: false,
  },
  {
    id: "4",
    name: "Caixinha Princesas",
    description: "Entre no mundo mágico das princesas com acessórios e atividades encantadoras",
    price: 89.9,
    image_url: "/princess-toys-box.jpg",
    theme: "Princesas",
    age_range: "3-8 anos",
    is_subscription: false,
  },
  {
    id: "5",
    name: "Caixinha Super-Heróis",
    description: "Aventuras emocionantes com seus super-heróis favoritos",
    price: 89.9,
    image_url: "/superhero-toys-kids.jpg",
    theme: "Super-Heróis",
    age_range: "4-10 anos",
    is_subscription: false,
  },
  {
    id: "6",
    name: "Caixinha Fundo do Mar",
    description: "Mergulhe nas profundezas do oceano e descubra criaturas marinhas",
    price: 84.9,
    image_url: "/ocean-sea-toys.jpg",
    theme: "Oceano",
    age_range: "3-8 anos",
    is_subscription: false,
  },
]

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="space-y-4 order-2 md:order-1">
                <h2 className="text-2xl md:text-4xl font-bold text-balance leading-tight">
                  Não sabe qual o presente ideal?
                </h2>
                <p className="text-base md:text-lg text-foreground/80 text-pretty leading-relaxed">
                  Descubra a caixinha ideal para seu filho.
                </p>
                <Button
                  size="lg"
                  className="text-base h-12 px-8 shadow-lg hover:shadow-xl transition-shadow bg-primary hover:bg-primary/90"
                  asChild
                >
                  <Link href="/quiz">Quero minha caixinha</Link>
                </Button>
              </div>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-xl order-1 md:order-2">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/fml2-doUc6HaCzOsQxVzDyC5DQqvVQzg8IQ.jpg"
                  alt="Família feliz com caixinha de presente"
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </section>

        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-secondary/10 via-accent/5 to-background py-24 md:py-40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-4xl text-center space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-5 py-2.5 text-sm font-semibold text-primary shadow-sm border border-primary/20">
                <Sparkles className="h-4 w-4" />✨ Entrega Grátis em Todo Brasil
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-balance leading-[1.1] tracking-tight">
                Alegria e Aprendizado em Cada Caixinha
              </h1>
              <p className="text-xl md:text-2xl text-foreground/80 text-pretty max-w-2xl mx-auto leading-relaxed">
                Surpreenda seu pequeno com caixas temáticas repletas de brinquedos educativos, atividades criativas e
                muito amor.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                <Button
                  size="lg"
                  className="text-lg h-14 px-10 shadow-lg hover:shadow-xl transition-shadow bg-primary hover:bg-primary/90"
                  asChild
                >
                  <Link href="/quiz">
                    <Sparkles className="h-5 w-5" />
                    Descobrir Minha Caixinha Ideal
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="text-lg h-14 px-8 border-2 border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                  asChild
                >
                  <Link href="/produtos">Explorar Todas as Caixas</Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground pt-2">🎁 Mais de 500 famílias felizes • ⭐ Avaliação 4.9/5</p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center space-y-3">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/15 text-primary">
                  <Gift className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Temas Variados</h3>
                <p className="text-muted-foreground text-pretty">
                  Dinossauros, fazenda, espaço, princesas e muito mais para despertar a imaginação.
                </p>
              </div>
              <div className="text-center space-y-3">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-secondary/15 text-secondary">
                  <Heart className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Feito com Carinho</h3>
                <p className="text-muted-foreground text-pretty">
                  Cada caixa é cuidadosamente preparada pensando no desenvolvimento da criança.
                </p>
              </div>
              <div className="text-center space-y-3">
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-accent/15 text-accent">
                  <Star className="h-6 w-6" />
                </div>
                <h3 className="text-xl font-semibold">Assinatura Mensal</h3>
                <p className="text-muted-foreground text-pretty">
                  Receba uma surpresa especial todo mês na porta da sua casa.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section className="py-16 md:py-24 bg-muted/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Nossas Caixinhas</h2>
              <p className="text-lg text-muted-foreground text-pretty max-w-2xl mx-auto">
                Escolha entre diversos temas encantadores ou assine para receber surpresas mensais.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
              {mockProducts.map((product) => (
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

            <div className="text-center mt-12">
              <Button size="lg" variant="outline" asChild>
                <Link href="/produtos">Ver Todos os Produtos</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-gradient-to-r from-accent/10 via-primary/10 to-secondary/10">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl shadow-xl">
                <Image
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/fml1-k6zdfRxWFO4ndztfPt0dh4fxCgEaYx.jpg"
                  alt="Família abrindo caixinha mágica"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="space-y-4">
                <h2 className="text-2xl md:text-4xl font-bold text-balance leading-tight">
                  Deseja receber uma Caixinha de Dengo todo mês?
                </h2>
                <p className="text-base md:text-lg text-foreground/80 text-pretty leading-relaxed">
                  Aqui, podemos facilitar isso para sua criança!
                </p>
                <Button
                  size="lg"
                  className="text-base h-12 px-8 shadow-lg hover:shadow-xl transition-shadow bg-secondary hover:bg-secondary/90"
                  asChild
                >
                  <Link href="/quiz">Quero minha caixinha</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center space-y-6 rounded-2xl bg-gradient-to-br from-secondary/15 via-accent/10 to-primary/15 p-8 md:p-12 border border-primary/20">
              <h2 className="text-3xl md:text-4xl font-bold text-balance">Não sabe qual escolher?</h2>
              <p className="text-lg text-muted-foreground text-pretty">
                Faça nosso quiz personalizado e descubra a caixinha perfeita para o seu filho!
              </p>
              <Button size="lg" className="bg-primary hover:bg-primary/90" asChild>
                <Link href="/quiz">Fazer Quiz Agora</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
