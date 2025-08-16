import HATEOAS from '../helpers/hateoas.js'
import { getTravels, createTravelModel, updateTravelModel, deleteTravelModel, getTravelsLimitModel, getTravelsLimitFormatModel, getTravelsQueryFormatModel, getTravelsFilterModel } from '../models/travelModel.js'

export const getAllTravels = async (req, res) => {
  try {
    const travels = await getTravels()
    const travelsWhithHateoas = await HATEOAS('travels', travels)
    res.status(200).json({ travels })
  } catch (error) {
    res.status(500).json({ error: 'Error al procesar la solicitud' })
  }
}

export const createTravel = async (req, res) => {
  try {
    const { destino, presupuesto } = req.body
    if (!destino || !presupuesto) {
      return res.status(400).json({ error: 'Faltan campos requeridos' })
    }
    const newTravel = await createTravelModel(destino, presupuesto)
    res.status(201).json({ newTravel })
  } catch (error) {
    console.error('Error al crear el viaje:', error)
    res.status(500).json({ error: 'Error al crear registro' })
  }
}

export const updateTravel = async (req, res) => {
  try {
    const { id } = req.params
    const { destino, presupuesto } = req.body

    const travel = await updateTravelModel({ destino, presupuesto, id })
    res.status(200).json({ travel })
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar registro' })
  }
}

export const deleteTravel = async (req, res) => {
  try {
    const { id } = req.params
    const travel = await deleteTravelModel(id)
    if (travel === 0) {
      res.status(500).json({ error: 'travel not fount' })
    }
  } catch (error) {
    res.status(500).json({ error })
  }
}

//AVANZADO
//LIMIT
export const getTravelsLimitController = async (req, res) => {
  try {
    const { limit } = req.query
    const travels = await getTravelsLimitModel(limit)
    res.status(200).json({ travels: travels })
  } catch (error) {
    res.status(500).json({ error: 'Error al procesar la solicitud' })
    console.error('[Error] =>', error)
  }
}

//PG-FORMAT
export const getTravelsQueryFormatController = async (req, res) => {
  try {
    const { orderBy, limit } = req.query
    const travels = await getTravelsLimitFormatModel(orderBy, limit)
    res.status(200).json({ travels })
  } catch (error) {
    res.status(500).json({ error: 'Error al procesar la solicitud' })
    console.error('[Error] =>', error)
  }
}

//PG-FORMAT
export const getTravelsQueryFormatOffsetController = async (req, res) => {
  try {
    const { orderBy, limit, page } = req.query

    const isPageValid = Number.isInteger(Number(page)) && Number(page) > 0
    if (!isPageValid) {
      res.status(400).json({ message: 'Invalid page number, page > 0' })
    }

    const travels = await getTravelsQueryFormatModel(orderBy, limit, page)
    res.status(200).json({ travels })
  } catch (error) {
    res.status(500).json({ error })
    console.error('[Error] =>', error)
  }
}

export const getTravelsFilterController = async (req, res) => {
  try {
    const filters = req.query
    const travels = await getTravelsFilterModel(filters)
    res.status(200).json({ travels })
  } catch (error) {
    res.status(500).json({ error: 'Error al procesar la solicitud' })
    console.error('[Error] =>', error)
  }
}
