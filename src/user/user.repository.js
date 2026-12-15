import pool from '../config/db.js'
import { handleError } from '../config/utils/errorHendler.js'

async function createUser (users) {
  try {
    const { nama, username, jabatan, password, role } = users
    const newUser = await pool.query(
      `INSERT INTO users (nama, username, jabatan, password, role) VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [nama, username, jabatan, password, role]
    )
    return newUser.rows[0]
  } catch (error) {
    handleError(error)
  }
}

async function getUserByUsername (username) {
  try {
    const login = await pool.query(`SELECT * FROM users WHERE username = $1`, [
      username
    ])
    return login.rows[0]
  } catch (error) {
    handleError(error)
  }
}

async function getAllUser () {
  try {
    const result = await pool.query(`SELECT * FROM users`)
    return result.rows
  } catch (error) {
    handleError(error)
  }
}

async function getUserById (id) {
  try {
    const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id])
    return result.rows[0]
  } catch (error) {
    handleError(error)
  }
}

async function editUsers (id, users) {
  try {
    const { nama, username, jabatan, password, role } = users

    const dataUser = await pool.query(
      `UPDATE users SET 
        nama = COALESCE($1, nama), 
        username = COALESCE($2, username), 
        jabatan = COALESCE($3, jabatan), 
        password = COALESCE($4, password), 
        role = COALESCE($5, role)
        WHERE id = $6 RETURNING *`,
      [nama, username, jabatan, password, role, id]
    )
    return dataUser.rows[0]
  } catch (error) {
    handleError(error)
  }
}

async function deleteUsers (id) {
  try {
    const { rowCount } = await pool.query(`DELETE FROM users WHERE id = $1`, [
      id
    ])
    return rowCount
  } catch (error) {
    handleError(error)
  }
}

export {
  createUser,
  getUserByUsername,
  getAllUser,
  getUserById,
  editUsers,
  deleteUsers
}
