import { z } from 'zod'
import { UserRole } from '@leave-mgmt/shared'

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6)
})

export const createUserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.nativeEnum(UserRole),
  managerId: z.string().optional()
})
