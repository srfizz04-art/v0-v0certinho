"use client"

import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import { LogOut } from "@/lib/icons"
import { setCurrentUser } from "@/lib/local-storage"
import { useToast } from "@/hooks/use-toast"

export function LogoutButton() {
  const router = useRouter()
  const { toast } = useToast()

  const handleLogout = async () => {
    setCurrentUser(null)
    localStorage.removeItem("userType")
    localStorage.removeItem("userEmail")

    toast({
      title: "Logout realizado",
      description: "Você saiu da sua conta com sucesso.",
    })

    router.push("/")
  }

  return (
    <Button variant="outline" className="w-full bg-transparent" onClick={handleLogout}>
      <LogOut className="h-4 w-4 mr-2" />
      Sair da Conta
    </Button>
  )
}
