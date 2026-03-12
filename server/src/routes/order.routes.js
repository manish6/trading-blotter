const express = require('express')
const router = express.Router()

const controller = require('../controllers/order.controller')

router.get('/client-algo', controller.getClientAlgoOrders)

router.get('/market/:parentId', controller.getMarketOrders)

module.exports = router