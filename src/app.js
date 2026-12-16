import express from 'express'
import userController from './user/user.controller.js'
import cors from 'cors'

const app = express()
const PORT = 3000

// Konfigurasi CORS
app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}))

// Middleware
app.use(express.json())

// Route pertama
app.get('/', (req, res) => {
  res.json({
    message: 'Backend Express.js berhasil berjalan!'
  })
})

app.use('/api/user', userController)

// Jalankan server
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`)
})
