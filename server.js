import express from 'express'
import 'dotenv/config'
import categoriasRoutes from './routes/categorias.routes.js'

const PORT = process.env.PORT || 3000

const app = express()
app.use(express.json())

app.use('/api', categoriasRoutes)

app.listen(PORT, console.log(`🔥Server is running on http://localhost:${PORT}`))

export default app
