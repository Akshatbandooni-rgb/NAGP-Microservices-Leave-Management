import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { findByEmail } from '../repositories/user.repository'
import { AppError } from '../errors/AppError'
import { config } from '../config'

export async function login(email: string, password: string): Promise<{ token: string; userId: string; role: string }> {
  const user = findByEmail(email)

  if (!user) {
    throw new AppError(401, 'Invalid credentials')
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash)

  if (!passwordMatches) {
    throw new AppError(401, 'Invalid credentials')
  }

  const token = jwt.sign(
    {
      userId: user.id,
      role: user.role,
      email: user.email
    },
    config.jwtSecret,
    {
      expiresIn: '8h'
    }
  )

  return {
    token,
    userId: user.id,
    role: user.role
  }
}
