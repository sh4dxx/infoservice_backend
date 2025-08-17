import { getCategorias } from '../models/categoriaModel.js'

export const getAllController = async (_, res) => {
  try {
    const categorias = await getCategorias()
    res.status(200).json(categorias)
  } catch (error) {
    res.status(500).json({ error: 'Error al procesar la solicitud' })
  }
}
