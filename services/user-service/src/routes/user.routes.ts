import { Router } from 'express'
import { getUserHandler, getUsersHandler, createUserHandler } from '../controllers/user.controller'
import { internalAuthMiddleware } from '../middleware/internalAuth.middleware'
import { createUserSchema } from '../validators/auth.validators'

const router = Router()

router.use(internalAuthMiddleware)

router.get('/', getUsersHandler)

router.get('/:id', getUserHandler)

router.post('/', (req, res, next) => {
  try {
    createUserSchema.parse(req.body)
    return createUserHandler(req, res, next)
  } catch (error) {
    next(error)
  }
})

export default router
