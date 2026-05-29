import bcrypt from 'bcrypt'
import { v4 as uuidv4 } from 'uuid'
import { save, findById, findAll } from '../repositories/user.repository'
import { publishUserCreated } from '../lib/rabbitmq'
import { AppError } from '../errors/AppError'
import { User, UserRole, UserCreatedEvent } from '@leave-mgmt/shared'

export interface NewUserPayload {
  name: string
  email: string
  password: string
  role: UserRole
  managerId?: string
}

export async function createUser(data: NewUserPayload): Promise<User> {
  const user: User = {
    id: uuidv4(),
    name: data.name,
    email: data.email,
    passwordHash: await bcrypt.hash(data.password, 10),
    role: data.role,
    managerId: data.managerId,
    createdAt: new Date().toISOString()
  }

  const savedUser = save(user)

  if (user.role === UserRole.EMPLOYEE) {
    const event: UserCreatedEvent = {
      eventType: 'UserCreated',
      correlationId: uuidv4(),
      payload: {
        userId: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        managerId: user.managerId,
        createdAt: user.createdAt
      }
    }

    publishUserCreated(event)
  }

  return savedUser
}

export function getUserById(id: string): User {
  const user = findById(id)

  if (!user) {
    throw new AppError(404, 'User not found')
  }

  return user
}

export function getAllUsers(): User[] {
  return findAll()
}
