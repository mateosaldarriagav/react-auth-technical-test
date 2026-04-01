import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect, useRef } from 'react'
import toast from 'react-hot-toast'
import { HiOutlineUser } from 'react-icons/hi'
import { useLocation, useNavigate } from 'react-router-dom'
import z from 'zod/v3'

import Form from '@/components/shared/form'
import FormInput from '@/components/shared/form-input'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useLogin } from '@/services/auth.service'
import useAuthStore from '@/store/auth.store'
import { mapLoginResponseToUser } from '@/utils/auth.mapper'
const loginSchema = z.object({
  username: z.string().min(1, 'El usuario es obligatorio'),
  password: z.string().min(1, 'La contraseña es obligatoria').min(6, 'Mínimo 6 caracteres'),
})

type LoginFormValues = z.infer<typeof loginSchema>

const AuthForm = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const loginMutation = useLogin()
  const { login, isAuthenticated } = useAuthStore()

  const hasLoggedIn = useRef(false)

  useEffect(() => {
    if (isAuthenticated && location.pathname === '/auth' && !hasLoggedIn.current) {
      toast('Ya tienes una sesión activa', { id: 'already-auth' })
      void navigate('/dashboard', { replace: true })
    }
  }, [isAuthenticated, location.pathname, navigate])

  useEffect(() => {
    if (location.pathname !== '/auth') {
      hasLoggedIn.current = false
    }
  }, [location.pathname])

  const handleLogin = (data: LoginFormValues) => {
    loginMutation.mutate(
      { username: data.username, password: data.password },
      {
        onSuccess: (response) => {
          const user = mapLoginResponseToUser(response)
          hasLoggedIn.current = true
          login(user, response.accessToken)
          toast.success('Sesión iniciada correctamente')
          void navigate('/dashboard')
        },
        onError: (error) => {
          toast.error(error.message)
        },
      },
    )
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="bg-primary/10 mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full">
          <HiOutlineUser className="text-primary h-6 w-6" />
        </div>
        <CardTitle>Iniciar Sesión</CardTitle>
        <CardDescription>Ingresa tus credenciales para acceder</CardDescription>
      </CardHeader>
      <Form<LoginFormValues>
        onSubmit={handleLogin}
        useFormProps={{ resolver: zodResolver(loginSchema) }}
      >
        <CardContent className="space-y-4">
          <FormInput<LoginFormValues> name="username" label="Usuario" placeholder="emilys" />
          <FormInput<LoginFormValues>
            name="password"
            label="Contraseña"
            type="password"
            placeholder="••••••••"
          />
        </CardContent>
        <CardFooter className="flex flex-col gap-3">
          <Button type="submit" className="w-full" isLoading={loginMutation.isPending}>
            Iniciar Sesión
          </Button>
          <Button
            type="button"
            variant="link"
            className="text-sm"
            onClick={() => void navigate('/auth/reset-password')}
          >
            ¿Olvidaste tu contraseña?
          </Button>
        </CardFooter>
      </Form>
    </Card>
  )
}

export default AuthForm
