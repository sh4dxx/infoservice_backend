import { createUserModel } from '../models/userModel.js'

export const registerUserController = async (req, res) => {
  try {
    const user = req.body
    const newUser = await createUserModel(user)
    console.log('usuario creado', newUser)
    res.status(201).json({ message: 'Usuario creado exitosamente', 'user ': newUser })
  } catch (error) {
    console.log(error)
  }
}
