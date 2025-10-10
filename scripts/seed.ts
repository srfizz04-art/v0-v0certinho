import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("Iniciando seed do banco de dados...")

  // Criar usuário admin
  const adminPassword = await bcrypt.hash("admin123", 10)
  const admin = await prisma.user.upsert({
    where: { email: "admin@caixinhadedengo.com" },
    update: {},
    create: {
      email: "admin@caixinhadedengo.com",
      password: adminPassword,
      name: "Administrador",
      isAdmin: true,
    },
  })

  console.log("Usuário admin criado:", admin.email)

  // Criar produtos
  const products = [
    {
      name: "Caixinha Dinossauros",
      description: "Explore o mundo pré-histórico com dinossauros incríveis e atividades educativas",
      price: 89.9,
      category: "Aventura",
      theme: "Dinossauros",
      ageRange: "3-8 anos",
      imageUrl: "/dinosaur-toys-box.jpg",
      stock: 50,
      isSubscription: false,
    },
    {
      name: "Caixinha Espaço",
      description: "Viaje pelo universo com planetas, foguetes e astronautas",
      price: 89.9,
      category: "Ciência",
      theme: "Espaço",
      ageRange: "4-10 anos",
      imageUrl: "/space-toys-kids.jpg",
      stock: 45,
      isSubscription: false,
    },
    {
      name: "Caixinha Fazenda",
      description: "Conheça os animais da fazenda e aprenda sobre a vida no campo",
      price: 79.9,
      category: "Natureza",
      theme: "Fazenda",
      ageRange: "2-6 anos",
      imageUrl: "/farm-animals-toys.jpg",
      stock: 60,
      isSubscription: false,
    },
    {
      name: "Caixinha Princesas",
      description: "Entre no mundo mágico das princesas com acessórios e atividades encantadoras",
      price: 89.9,
      category: "Fantasia",
      theme: "Princesas",
      ageRange: "3-8 anos",
      imageUrl: "/princess-toys-box.jpg",
      stock: 55,
      isSubscription: false,
    },
    {
      name: "Caixinha Super-Heróis",
      description: "Aventuras emocionantes com seus super-heróis favoritos",
      price: 89.9,
      category: "Aventura",
      theme: "Super-Heróis",
      ageRange: "4-10 anos",
      imageUrl: "/superhero-toys-kids.jpg",
      stock: 40,
      isSubscription: false,
    },
    {
      name: "Caixinha Fundo do Mar",
      description: "Mergulhe nas profundezas do oceano e descubra criaturas marinhas",
      price: 84.9,
      category: "Natureza",
      theme: "Oceano",
      ageRange: "3-8 anos",
      imageUrl: "/ocean-sea-toys.jpg",
      stock: 50,
      isSubscription: false,
    },
  ]

  for (const product of products) {
    await prisma.product.upsert({
      where: { id: product.name },
      update: {},
      create: product,
    })
  }

  console.log("Produtos criados com sucesso!")
  console.log(`Total de produtos: ${products.length}`)
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
