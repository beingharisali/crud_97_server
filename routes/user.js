const express = require('express')
const {create, getUsers, editUser, deleteUser, getSingleUser} = require('../controllers/user')
const router = express.Router()

router.post('/create', create)
router.get('/users', getUsers)
router.patch('/users/:id', editUser)
router.delete('/users/:id', deleteUser)
router.get('/users/:id', getSingleUser)

module.exports = router