"use client"

import Link from "next/link"
import { ShoppingCart, User, Settings } from "@/lib/icons"
import { Button } from "@/components/ui/button"
import Image from "next/image"
import { useAuth } from "@/lib/auth-context"

export function Header() {
  const { user, isLoading } = useAuth()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.png"
            alt="Dengo na Caixinha"
            width={180}
            height={60}
            className="h-12 w-auto"
            priority
            unoptimized
          />
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium hover:text-primary transition-colors">
            Início
          </Link>
          <Link href="/produtos" className="text-sm font-medium hover:text-primary transition-colors">
            Produtos
          </Link>
          <Link href="/sobre" className="text-sm font-medium hover:text-primary transition-colors">
            Quem Somos
          </Link>
          <Link href="/quiz" className="text-sm font-medium hover:text-primary transition-colors">
            Quiz
          </Link>
          <Link href="/contato" className="text-sm font-medium hover:text-primary transition-colors">
            Contato
          </Link>
          <Link href="/assinatura" className="text-sm font-medium hover:text-primary transition-colors">
            Assinatura
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" asChild>
            <Link href="/carrinho">
              <ShoppingCart className="h-5 w-5" />
              <span className="sr-only">Carrinho</span>
            </Link>
          </Button>

          {!isLoading && (
            <>
              {user ? (
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/conta">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Minha Conta</span>
                  </Link>
                </Button>
              ) : (
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/auth/login">
                    <User className="h-5 w-5" />
                    <span className="sr-only">Entrar</span>
                  </Link>
                </Button>
              )}

              {user?.isAdmin && (
                <Button variant="ghost" size="icon" asChild>
                  <Link href="/admin">
                    <Settings className="h-5 w-5" />
                    <span className="sr-only">Admin</span>
                  </Link>
                </Button>
              )}
            </>
          )}
        </div>
      </div>
    </header>
  )
}
