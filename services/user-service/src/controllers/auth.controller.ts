import { Request, Response, NextFunction } from 'express'
import { login } from '../services/auth.service'

export async function loginHandler(req: Request, res: Response, next: NextFunction): Promise<void> {
  try {
    const { email, password } = req.body
    const result = await login(email, password)

    res.json({
      token: result.token,
      userId: result.userId,
      role: result.role,
      expiresIn: '8h'
    })
  } catch (error) {
    next(error)
  }
}
