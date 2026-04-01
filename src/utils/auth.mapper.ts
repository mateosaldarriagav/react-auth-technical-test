import type { AuthUser, LoginResponse } from '@/types/auth.type'

const mapLoginResponseToUser = (data: LoginResponse): AuthUser => ({
  id: data.id,
  username: data.username,
  email: data.email,
  firstName: data.firstName,
  lastName: data.lastName,
  image: data.image,
})

export { mapLoginResponseToUser }
