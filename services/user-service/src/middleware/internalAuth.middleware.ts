import { Request, Response, NextFunction } from 'express'
import { UserRole } from '@leave-mgmt/shared'
import { AppError } from '../errors/AppError'
import { config } from '../config'

function isUserRole(role: string): role is UserRole {
  return Object.values(UserRole).includes(role as UserRole)
}

export function internalAuthMiddleware(req: Request, res: Response, next: NextFunction): void {
  const internalSecret = req.header('X-Internal-Secret')
  const userId = req.header('X-User-Id')
  const role = req.header('X-User-Role')

  if (!internalSecret || internalSecret !== config.internalSecret) {
    throw new AppError(401, 'Invalid internal authentication')
  }

  if (!userId || !role || !isUserRole(role)) {
    throw new AppError(401, 'Missing user context headers')
  }

  req.user = {
    userId,
    role
  }

  next()
}
