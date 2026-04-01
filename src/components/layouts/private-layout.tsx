import { useEffect } from 'react'
import toast from 'react-hot-toast'
import { HiOutlineLogout, HiOutlineUser } from 'react-icons/hi'
import { Navigate, Outlet, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/button'
import useAuthStore from '@/store/auth.store'

const PrivateLayout = () => {
  const navigate = useNavigate()

  const { isAuthenticated, logout, user } = useAuthStore()

  useEffect(() => {
    if (!isAuthenticated) {
      toast.error('Debes iniciar sesión para acceder', { id: 'auth-error' })
    }
  }, [])

  if (!isAuthenticated) {
    return <Navigate to="/auth" replace />
  }

  const handleLogout = () => {
    logout()
    toast.success('Sesión cerrada correctamente')
    void navigate('/auth')
  }

  return (
    <div className="bg-background min-h-screen">
      <header className="border-border bg-card sticky top-0 z-10 border-b">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
          <h1 className="text-foreground text-lg font-semibold">Mi Aplicación</h1>
          <div className="flex items-center gap-3">
            <div className="text-muted-foreground flex items-center gap-2 text-sm">
              <HiOutlineUser className="h-4 w-4" />
              <span>{user?.username}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <HiOutlineLogout className="mr-1 h-4 w-4" />
              Salir
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl p-4">
        <Outlet />
      </main>
    </div>
  )
}

export default PrivateLayout
