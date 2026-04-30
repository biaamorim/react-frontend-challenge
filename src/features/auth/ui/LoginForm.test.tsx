import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoginForm } from './LoginForm'

vi.mock('@tanstack/react-router', () => ({
  useNavigate: () => vi.fn(),
  Link: ({ children }: { children: React.ReactNode }) => <a>{children}</a>,
}))

vi.mock('@/entities/user/model/auth.store', () => ({
  useAuthStore: (selector: (s: { login: ReturnType<typeof vi.fn> }) => unknown) =>
    selector({ login: vi.fn() }),
}))

describe('LoginForm', () => {
  const onSuccess = vi.fn()

  it('renders email and password inputs', () => {
    render(<LoginForm onSuccess={onSuccess} />)
    expect(screen.getByLabelText(/e-mail/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/senha/i)).toBeInTheDocument()
  })

  it('shows validation error for invalid email', async () => {
    const user = userEvent.setup()
    render(<LoginForm onSuccess={onSuccess} />)

    await user.type(screen.getByLabelText(/e-mail/i), 'invalid-email')
    await user.type(screen.getByLabelText(/senha/i), 'secret123')
    await user.click(screen.getByRole('button', { name: /entrar/i }))

    await waitFor(() => {
      expect(screen.getByText(/e-mail inválido/i)).toBeInTheDocument()
    })
  })

  it('shows validation error for short password', async () => {
    const user = userEvent.setup()
    render(<LoginForm onSuccess={onSuccess} />)

    await user.type(screen.getByLabelText(/e-mail/i), 'test@example.com')
    await user.type(screen.getByLabelText(/senha/i), '123')
    await user.click(screen.getByRole('button', { name: /entrar/i }))

    await waitFor(() => {
      expect(screen.getByText(/mínimo 6 caracteres/i)).toBeInTheDocument()
    })
  })
})
