"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { LogOut } from "@/lib/icons"
import { useAuth } from "@/lib/auth-context"
import { useToast } from "@/hooks/use-toast"

export function LogoutButton() {
  const router = useRouter()
  const { logout } = useAuth()
  const { toast } = useToast()

  const handleLogout = async () => {
    try {
      await logout()
      toast({
        title: "Logout realizado",
        description: "Você saiu da sua conta",
      })
      router.push("/")
      router.refresh()
    } catch (error) {
      toast({
        title: "Erro ao sair",
        description: "Tente novamente",
        variant: "destructive",
      })
    }
  }

  return (
    <Button variant="outline" className="w-full bg-transparent" onClick={handleLogout}>
      <LogOut className="h-4 w-4 mr-2" />
      Sair da Conta
    </Button>
  )
}
