import { Router } from 'express'
import { registerUserController } from '../src/controllers/userController.js'

const router = Router()

router.post('/register', registerUserController)

export default router
