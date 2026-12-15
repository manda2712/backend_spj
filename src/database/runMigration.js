import fs from 'fs'
import pool from '../config/db.js'

const run = async () => {
  try {
    const sql = fs.readFileSync('./src/database/init.sql', 'utf-8')
    await pool.query(sql)
    console.log('berhasil migrate')
  } catch (error) {
    console.log('gagal', error)
    process.exit(1)
  }
}

run()
