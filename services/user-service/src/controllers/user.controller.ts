import { Request, Response, NextFunction } from 'express'
import { getUserById, getAllUsers, createUser } from '../services/user.service'
import { UserRole } from '@leave-mgmt/shared'

function sanitizeUser(user: unknown): unknown {
  if (typeof user !== 'object' || user === null) {
    return user
  }

  const sanitized = { ...user } as Record<string, unknown>
  delete sanitized.passwordHash
  return sanitized
}

export async function getUserHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = getUserById(req.params.id)
    res.json(sanitizeUser(user))
  } catch (error) {
    next(error)
  }
}

export async function getUsersHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    if (req.user?.role !== UserRole.MANAGER) {
      res.status(403).json({ error: 'Forbidden' })
      return
    }

    const users = getAllUsers().map((user) => sanitizeUser(user))
    res.json(users)
  } catch (error) {
    next(error)
  }
}

export async function createUserHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const user = await createUser(req.body)
    res.status(201).json(sanitizeUser(user))
  } catch (error) {
    next(error)
  }
}
