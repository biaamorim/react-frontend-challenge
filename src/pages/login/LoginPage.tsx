import { useNavigate } from '@tanstack/react-router'
import { LoginForm } from '@/features/auth/ui/LoginForm'

export function LoginPage() {
  const navigate = useNavigate()

  const handleSuccess = () => {
    void navigate({ to: '/dashboard' })
  }

  return <LoginForm onSuccess={handleSuccess} />
}
