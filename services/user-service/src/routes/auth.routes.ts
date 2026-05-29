import { Router } from 'express'
import { loginHandler } from '../controllers/auth.controller'
import { loginSchema } from '../validators/auth.validators'

const router = Router()

router.post('/login', (req, res, next) => {
  try {
    loginSchema.parse(req.body)
    return loginHandler(req, res, next)
  } catch (error) {
    next(error)
  }
})

export default router
