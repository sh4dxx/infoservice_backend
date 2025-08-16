import poll from '../../db/config.js'
import bcrypt from 'bcryptjs'

export const createUserModel = async (user) => {
  const { nombre, apellido, email, password } = user
  const hashedPassword = await bcrypt.hashSync(password)
  const sqlQuery = {
    text: 'INSERT INTO usuarios (nombre, apellido, email, password) VALUES ($1, $2, $3, $4) RETURNING nombre, apellido, email ',
    values: [nombre, apellido, email, hashedPassword]
  }
  console.log('query ' + sqlQuery)
  const result = await poll.query(sqlQuery)
  return result.rows[0]
}

export const findUserByEmail = async (email) => {
  const sqlQuery = {
    text: 'SELECT * FROM usuarios WHERE email = $1',
    values: [email]
  }
  const result = await poll.query(sqlQuery)
  return result.rows[0]
}
