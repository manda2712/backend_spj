import pool from '../config/db.js'
import { handleError } from '../config/utils/errorHendler.js'

async function createJenisSPJ (spj) {
  try {
    const { jenisSpj } = spj
    const result = await pool.query(
      `INSERT INTO jenisSpj (jenisSpj) VALUES ($1) RETURNING *`,
      [jenisSpj]
    )
    return result.rows[0]
  } catch (error) {
    handleError(error)
  }
}

async function getAllJnisSpj () {
  try {
    const spjResult = await pool.query(`SELECT * FROM jenisSpj`)
    return spjResult.rows
  } catch (error) {
    handleError(error)
  }
}

async function getJenisSpjById (id) {
  try {
    const result = await pool.query(`SELECT * FROM jenisSpj WHERE id = $1`, [
      id
    ])
    return result.rows[0]
  } catch (error) {
    handleError(error)
  }
}

async function editJenisSpj (id, jenisSpj) {
  try {
    const { jenisSpj } = jenisSpj

    const dataSpj = await pool.query(
      `UPDATE jenisSpj SET jenisSpj = COALESCE($1, jenisSpj) WHERE id = $2 RETURNING *`,
      [jenisSpj]
    )
    return dataSpj.rows[0]
  } catch (error) {
    handleError(error)
  }
}

async function deleteSpj (id) {
  try {
    const { rowCount } = await pool.query(
      `DELETE FROM jenisSpj WHERE id = $1`,
      [id]
    )
    return rowCount
  } catch (error) {
    handleError(error)
  }
}

export {
  createJenisSPJ,
  getAllJnisSpj,
  getJenisSpjById,
  editJenisSpj,
  deleteSpj
}
