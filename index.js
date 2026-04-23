const express = require('express')
const users = require('./users')
const HomeRoutes = require('./Routes/homeRoutes')
const UserActivityRoutes = require('./Routes/UserActivityRoutes')
const port = 8089

const server = express()

server.use('/', HomeRoutes)
server.use('/api/v1/users', UserActivityRoutes)

server.listen(port, () => {
    console.log(`Server is listening at ${port}`)
})