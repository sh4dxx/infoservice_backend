import poll from '../../db/config.js'

export const getCategorias = async () => {
  const query = 'SELECT * FROM categorias'
  const response = await poll.query(query)
  return response.rows
}
