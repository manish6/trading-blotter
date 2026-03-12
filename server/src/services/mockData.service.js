let orders = []

function generateOrders() {

 orders = []

 let id = 1

 for (let c = 1; c <= 200; c++) {

   const clientId = id++

   orders.push({
     orderId: clientId,
     level: "CLIENT",
     clientName: "Client " + c,
     symbol: "AAPL",
     side: "BUY",
     price: 180,
     quantity: 1000
   })

   const algoCount = Math.floor(Math.random()*3) + 1

   for (let a = 1; a <= algoCount; a++) {

     const algoId = id++

     orders.push({
       orderId: algoId,
       parentId: clientId,
       level: "ALGO",
       clientName: "Client " + c,
       symbol: "AAPL",
       side: "BUY",
       price: 170,
       quantity: 300
     })

     for (let m = 0; m < 200; m++) {

       orders.push({
         orderId: id++,
         parentId: algoId,
         level: "MARKET",
         clientName: "Client " + c,
         symbol: "AAPL",
         side: "BUY",
         price: 180 + Math.random(),
         quantity: Math.floor(Math.random()*50)
       })

     }

   }

 }

}

function getClientAlgoOrders() {

 return orders.filter(o =>
   o.level === "CLIENT" || o.level === "ALGO"
 )

}

function getMarketOrders(parentId) {

 return orders.filter(o =>
   o.parentId == parentId && o.level === "MARKET"
 )

}

generateOrders()

module.exports = {
 getClientAlgoOrders,
 getMarketOrders
}