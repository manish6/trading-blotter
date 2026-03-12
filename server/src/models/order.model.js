const mongoose = require('mongoose')

const OrderSchema = new mongoose.Schema({

 orderId: Number,

 parentId: Number,

 level: {
  type: String,
  enum: ['CLIENT','ALGO','MARKET']
 },

 clientName: String,

 symbol: String,

 side: String,

 price: Number,

 quantity: Number,

 created: Date

})

OrderSchema.index({ parentId:1 })
OrderSchema.index({ level:1 })

module.exports = mongoose.model('Order', OrderSchema)