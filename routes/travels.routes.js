import { Router } from 'express'
import { getAllTravels, createTravel, updateTravel, deleteTravel, getTravelsLimitController, getTravelsQueryFormatController, getTravelsQueryFormatOffsetController, getTravelsFilterController } from '../src/controllers/travelsController.js'
import { verifyToken } from '../middleware/verifyToken.middleware.js'
const router = Router()

router.get('/travels', getAllTravels)
router.post('/travel', verifyToken, createTravel)

router.put('/travel/:id', verifyToken, updateTravel)
router.delete('/travel/:id', verifyToken, deleteTravel)

//Avanzado
router.get('/travels_limit', getTravelsLimitController)
router.get('/travels_limit_orderBy', getTravelsQueryFormatController)

//Respuesta con limit y orderBY
router.get('/travels_limit_offset', getTravelsQueryFormatOffsetController)
router.get('/travels_filters', getTravelsFilterController)
export default router

// export default (travelsController) => {
//   router.get('/', travelsController.getTravelsController);
//   router.get('/:id', travelsController.getTravelByIdController);
//   router.post('/', travelsController.createTravelController);
//   router.put('/:id', travelsController.updateTravelController);
//   router.delete('/:id', travelsController.deleteTravelController);

//   return router;
// }