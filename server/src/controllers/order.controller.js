const mockService = require('../services/mockData.service')

exports.getClientAlgoOrders = (req,res) => {

 const orders = mockService.getClientAlgoOrders()

 res.json(orders)

}

exports.getMarketOrders = (req,res) => {

 const parentId = req.params.parentId

 const orders = mockService.getMarketOrders(parentId)

 res.json(orders)

}