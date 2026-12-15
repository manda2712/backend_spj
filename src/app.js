import express from 'express'
import userController from './user/user.controller.js'

const app = express()
const PORT = 3000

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
