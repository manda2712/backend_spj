import express from 'express'
import * as userService from './user.service.js'

const router = express.Router()

router.post('/insert', async (req, res) => {
  try {
    const users = {
      ...req.body
    }
    const newUser = await userService.insertUsers(users)
    res.status(201).json(newUser)
  } catch (error) {
    res.status(400).send(error.message)
  }
})

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body
    const result = await userService.loginUsers(username, password)

    res.status(200).json(result)
  } catch (error) {
    res.status(401).json({
      message: error.message
    })
  }
})

router.get('/', async (req, res) => {
  try {
    const users = await userService.getAllUsers()
    res.status(200).json(users)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const users = await userService.getUsersById(id)
    res.status(200).json(users)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

router.patch('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const users = req.body
    const updateUsers = await userService.editDataUsers(id, users)
    res.status(200).json(updateUsers)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params
    const result = await userService.deleteDataUsers(id)
    res.status(200).json(result)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router
