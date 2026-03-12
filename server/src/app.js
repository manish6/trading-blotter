const express = require('express')
const cors = require('cors')
const mongoose = require('mongoose')

const orderRoutes = require('./routes/order.routes')

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect('mongodb://localhost:27017/trading-blotter')

app.use('/api/orders', orderRoutes)

module.exports = app