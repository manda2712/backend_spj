import * as userRepository from './user.repository.js'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

async function insertUsers (users) {
  const { nama, username, jabatan, password, role } = users

  if (!nama || !username || !jabatan || !password || !role) {
    throw new Error('Semua data wajib diisi')
  }
  const hashedPassword = await bcrypt.hash(password, 10)
  const newUser = await userRepository.createUser({
    nama,
    username,
    jabatan,
    password: hashedPassword,
<<<<<<< HEAD
    role
=======
    removeEventListener
>>>>>>> 487e3ee04e8406b8943994f25ccfb51354f4542b
  })
  return newUser
}

async function loginUsers (username, password) {
  const users = await userRepository.getUserByUsername(username)

  if (!users) {
    throw new Error('Username kamu salah!')
  }
  const passwordValid = await bcrypt.compare(password, users.password)

  if (!passwordValid) {
    throw new Error('Password kamu salah')
  }

  const token = jwt.sign(
    {
      id: users.id,
      username: users.username,
      role: users.role
    },
    process.env.JWT_SECRET,
    { expiresIn: '1d' }
  )

  return {
    message: 'Kamu Berhasil Login',
    token
  }
}

async function getAllUsers () {
  const users = await userRepository.getAllUser()
  return users
}

async function getUsersById (id) {
  const users = await userRepository.getUserById(id)
  if (!users) {
    throw new Error('Data User Tidak Ada')
  }
  return users
}

async function editDataUsers (id, users) {
  const existingUser = await userRepository.getUserById(id)

  if (!existingUser) {
    throw new Error('Data User Tidak Ditemukan')
  }

  const dataUpdate = { ...users }
  if (dataUpdate.password) {
    dataUpdate.password = await bcrypt.hash(dataUpdate.password, 10)
  }

  const updateDataUsers = await userRepository.editUsers(id, dataUpdate)
  return updateDataUsers
}

async function deleteDataUsers (id) {
  const users = await userRepository.getUserById(id)

  if (!users) {
    throw new Error('Data user tidak ditemukan')
  }

  await userRepository.deleteUsers(id)

  return { message: 'Data user telah berhasil dihapus' }
}

export {
  insertUsers,
  loginUsers,
  getAllUsers,
  getUsersById,
  editDataUsers,
  deleteDataUsers
}
