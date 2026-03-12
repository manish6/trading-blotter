const http = require('http')
const app = require('./src/app')
const socket = require('./src/websocket/socket')

const server = http.createServer(app)

socket.init(server)

const PORT = 5000

server.listen(PORT, () => {
 console.log(`Server running on port ${PORT}`)
})