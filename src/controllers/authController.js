import { findUserByEmail } from '../models/userModel.js'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body
    const user = await findUserByEmail(email)

    if (!user) {
      return res.status(401).json({ message: 'Usuario no autorizado' })
    }

    const isPasswordValid = bcrypt.compareSync(password, user.password)
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Contraseña incorrecta' })
    }

    const token = jwt.sign({ email }, process.env.JWTSECRET, { expiresIn: '30s' })

    res.status(200).json({ message: 'inicio de session correcto', email, token })
  } catch (error) {
    console.error(error)
    res.status(500).json({ message: 'Error al iniciar sesión' })
  }
}

export { loginUser }
