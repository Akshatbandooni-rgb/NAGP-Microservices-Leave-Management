import bcrypt from 'bcrypt'
import { User, UserRole } from '@leave-mgmt/shared'

const users = new Map<string, User>()

const seedUsers: Array<Omit<User, 'passwordHash'>> = [
  {
    id: 'emp-001',
    name: 'Alice Johnson',
    email: 'alice@company.com',
    role: UserRole.EMPLOYEE,
    managerId: 'mgr-001',
    createdAt: new Date().toISOString()
  },
  {
    id: 'emp-002',
    name: 'Bob Smith',
    email: 'bob@company.com',
    role: UserRole.EMPLOYEE,
    managerId: 'mgr-001',
    createdAt: new Date().toISOString()
  },
  {
    id: 'mgr-001',
    name: 'Charlie Manager',
    email: 'charlie@company.com',
    role: UserRole.MANAGER,
    createdAt: new Date().toISOString()
  }
]

for (const seed of seedUsers) {
  users.set(seed.id, {
    ...seed,
    passwordHash: bcrypt.hashSync('password123', 10)
  })
}

export function findById(id: string): User | undefined {
  return users.get(id)
}

export function findByEmail(email: string): User | undefined {
  return Array.from(users.values()).find((user) => user.email === email)
}

export function save(user: User): User {
  users.set(user.id, user)
  return user
}

export function findAll(): User[] {
  return Array.from(users.values())
}
