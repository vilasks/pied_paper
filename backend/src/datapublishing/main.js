const {Server} = require('socket.io')
let WebSocketServer = null;

function InitWebSocketServer(httpServer){
    WebSocketServer = new Server(httpServer,{
        cors: {
            origin: "*"
        }
    })
    WebSocketServer.on('connection', (socket) => {
        console.log(socket.id)
        SetupClientListeners(socket)
    })
    WebSocketServer.on("disconnected",() => {
        console.log("User disconnected")
    })
    return WebSocketServer;
}
let interval = null;
function SetupClientListeners(socket){
    socket.on('subscribe',(data) => {
        console.log("subscribe",data)
        if(data?.symbol){
            const {dataserver} = require('../datasource/deltaindia')
            if(WebSocketServer.of('/').adapter.rooms.get(data.symbol)){
                if(WebSocketServer.of('/').adapter.rooms.get(data.symbol).size <= 0){
                    dataserver.Subscribe('ticker',[data.symbol])
                    console.log("sub sent" + data.symbol)
                }
            }else{
                socket.join(data.symbol)
                dataserver.Subscribe('ticker',[data.symbol])
            }
            // interval = setInterval(() => {
            //     let priceData = {
            //         "timestamp": 1781457351570354,
            //         "type": "mark_price",
            //         "symbol": "BTCUSD",
            //         "delta": null,
            //         "theta": null,
            //         "product_id": 27,
            //         "price": "63941.72735701",
            //         "price_band": {
            //             "lower_limit": "60743.23127323",
            //             "upper_limit": "67137.25561778"
            //         },
            //         "spot": null,
            //         "annualized_basis": "-0.4238354316687355581473154960",
            //         "best_ask": "63939",
            //         "best_ask_mm": "63939",
            //         "best_bid": "63938",
            //         "best_bid_mm": "63938",
            //         "vega": null,
            //         "gamma": null,
            //         "rho": null
            //     }
            //     priceData.price = (parseFloat(priceData.price) + (Math.random() * 10)).toString()
            //     socket.emit("data",priceData)
            // }, 1000);
        }
    })
    socket.on('unsubscribe',(data) => {
        console.log("unsubscribe",data)
        if(data?.symbol){
            const {dataserver} = require('../datasource/deltaindia')
            socket.leave(data.symbol)
            if(WebSocketServer.of('/').adapter.rooms.get(data.symbol)){
                if(WebSocketServer.of('/').adapter.rooms.get(data.symbol).size <= 0){
                    dataserver.UnSubscribe('ticker',[data.symbol])
                    console.log("unsub sent" + data.symbol)
                }
            }
            // clearInterval(interval)
        }
    })
}

function getWebSocketServer(){
    return WebSocketServer;
}

module.exports = {WebSocketServer, InitWebSocketServer, getWebSocketServer}