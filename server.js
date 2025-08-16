import express from 'express'
import 'dotenv/config'
import travelsRoutes from './routes/travels.routes.js'
import userRoutes from './routes/user.routes.js'
import authRoutes from './routes/auth.routes.js'

import { travelLogs } from './middleware/travels.middleware.js'

const PORT = process.env.PORT || 3000

const app = express()
app.use(express.json())
app.use(travelLogs)

app.use('/api', userRoutes)
app.use('/api', authRoutes)
app.use('/api', travelsRoutes)

app.listen(PORT, console.log(`🔥Server is running on http://localhost:${PORT}`))

export default app
