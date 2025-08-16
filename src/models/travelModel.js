import poll from '../../db/config.js'
import format from 'pg-format'

export const getTravels = async () => {
  const query = 'SELECT * FROM viajes'
  const response = await poll.query(query)
  return response.rows
}

export const createTravelModel = async (destino, presupuesto) => {
  const sqlQuery = {
    text: 'INSERT INTO viajes (destino, presupuesto) VALUES ($1, $2) RETURNING *',
    values: [destino, presupuesto]
  }
  const result = await poll.query(sqlQuery)
  return result.rows
}

// Se puede realizar de esta forma pero es mas lento en procesar la consulta
// export const createTrabelModel = async (destino, presupuesto) => {
//   const consulta = 'INSERT INTO travels (destino, presupuesto) VALUES ($1, $2) RETURNING *'
//   const values = [destino, presupuesto]
//   const result = await poll.query(consulta, values)
//   console.log('viaje creado:', result)
//   return result.rows
// }

export const updateTravelModel = async ({ destino, presupuesto, id }) => {
  const sqlQuery = {
    text: 'UPDATE viajes SET destino = $1, presupuesto = $2 WHERE id = $3 RETURNING *',
    values: [destino, presupuesto, id]
  }
  const result = await poll.query(sqlQuery)
  return result.rows[0]
}

export const deleteTravelModel = async (id) => {
  const sqlQuery = {
    text: 'DELETE viajes WHERE id = $1 ',
    values: [id]
  }
  const result = await poll.query(sqlQuery)
  return result.rowCount
}

export const getTravelsLimitModel = async (limit = 5) => {
  const sqlQuery = {
    text: 'SELECT * FROM viajes LIMIT $1',
    values: [limit]
  }
  const result = await poll.query(sqlQuery)
  return result.rows
}

//PG FORMAT
export const getTravelsLimitFormatModel = async (orderBy = 'id_ASC', limit = 5) => {
  const [attribute, direction] = orderBy.split('_')
  const formatQuery = format(
    'SELECT * FROM viajes ORDER BY %s %s LIMIT %s', attribute, direction, limit
  )
  console.log('formatQuery:', formatQuery)
  const result = await poll.query(formatQuery)
  return result.rows
}

//order, limit, page
export const getTravelsQueryFormatModel = async (orderBy = 'id_ASC', limit = 5, page = 1) => {
  const [attribute, direction] = orderBy.split('_')
  const offset = (page - 1) * limit
  const formatQuery = format(
    'SELECT * FROM viajes ORDER BY %s %s LIMIT %s OFFSET %s', attribute, direction, limit, offset
  )
  console.log('formatQuery:', formatQuery)
  const result = await poll.query(formatQuery)
  return result.rows
}

//filtros
export const getTravelsFilterModel = async ({presupuestoMin, presupuestoMax}) => {
  const filtros = []
  if (presupuestoMin) {
    filtros.push(`presupuesto >= ${presupuestoMin}`)
  }
  if (presupuestoMax) {
    filtros.push(`presupuesto <= ${presupuestoMax}`)
  }

  let query = 'SELECT * FROM viajes'
  query += filtros.length > 0 ? ` WHERE ${filtros.join(' AND ')}` : ''

  const result = await poll.query(query)
  return result.rows
}
 