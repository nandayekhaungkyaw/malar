import { Button } from "@/components/ui/button"
import Authlayout from "@/modules/auth/components/AuthLayout"
import LoginForm from "@/modules/auth/components/LoginForm"
import { Login } from "@/service/AuthService"

export default function Page() {
  return (
    <Authlayout>
      <LoginForm />
    </Authlayout>
  )
}
