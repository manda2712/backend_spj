import { Pool } from 'pg'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'
import { dirname, resolve } from 'path'

const __filename = fileURLToPath(import.meta.url)
const __dirname = dirname(__filename)

dotenv.config({
  path: resolve(__dirname, '../../.env')
})

console.log('DB_HOST:', process.env.DB_HOST)
console.log('DB_PORT:', process.env.DB_PORT)
console.log('DB_USER:', process.env.DB_USER)
console.log('DB_PASSWORD:', typeof process.env.DB_PASSWORD)
console.log('DB_NAME:', process.env.DB_NAME)
console.log('JWT_SECRET tersedia:', Boolean(process.env.JWT_SECRET))

const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
})

pool.on('error', err => {
  console.error('Unexpected database error:', err)
})

export default pool
