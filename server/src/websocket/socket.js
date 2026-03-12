const socketio = require('socket.io')

let io

exports.init = (server) => {

 io = socketio(server, {
   cors: { origin: '*' }
 })

 io.on('connection', socket => {

   console.log('client connected')

 })

 setInterval(() => {

   const update = {
     orderId: Math.floor(Math.random()*1000),
     price: Math.random()*100
   }

   io.emit('order-update', update)

 },2000)

}