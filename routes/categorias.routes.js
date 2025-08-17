import { Router } from 'express'
import { getAllController } from '../src/controllers/categoriaController.js'
const router = Router()

router.get('/categorias', getAllController)

export default router
