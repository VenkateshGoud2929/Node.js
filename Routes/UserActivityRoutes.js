const express = require('express')
const { UserbyGender, UserByName, getAllUsers } = require('../Controllers/UsersController')
const router = express.Router()

// Query parameters - api/v1/users?gender=male&name=John Doe

router.get('/', UserbyGender)

// get All users - /api/v1/users/Allusers

router.get('/Allusers', getAllUsers)

// URL parameters - /api/v1/users/Jane Smith

router.get('/:name', UserByName)

module.exports = router;