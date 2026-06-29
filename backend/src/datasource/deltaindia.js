const WebSocket = require('ws');
const crypto = require('crypto');
const {WebSocketServer,getWebSocketServer} = require("../datapublishing/main")

class SockerServer {
  // ─── Configuration ────────────────────────────────────────────────────────────
  WEBSOCKET_URL = 'wss://public-socket.india.delta.exchange'; // Production
  // const WEBSOCKET_URL = 'wss://testnet-socket.india.delta.exchange'; // Testnet (Demo)
  API_KEY    = 'DOT2vmKDczq9EzxegEdSw2AWg0kKlr';
  API_SECRET = '0g9RYxQOgJq5LqakXlqKDYNqAuzxrUIDvuWpeWisCGKgoHTTueB0Iws0mLpb';
  heartbeatTimer = null;
  pingInterval = null;
  ws = null;
  isready = false;

  constructor(){
    this.ws = new WebSocket(this.WEBSOCKET_URL);
    this.SetListeners();
    this.EnableHeartBeat()
    this.StartPing();
  }

  static CreateSymbol(channel,symbol){
    switch(channel){
      case "mark_price":
        return "MARK:"+symbol;
      default:
        return symbol;
    }
  }

  static ExtractSymbol(channel,symbol){
    switch(channel){
      case "mark_price":
        let symbol_split = symbol.split(":")
        return symbol_split.length > 1 ? symbol_split[1] : ''
      default:
        return symbol
    }
  }

  SendMessage(payload){
    if(this.ws.readyState === WebSocket.OPEN){
      this.ws.send(JSON.stringify(payload))
    }
  }

  ResetHeartbeatTimer() {
    if (this.heartbeatTimer) clearTimeout(this.heartbeatTimer);
    this.heartbeatTimer = setTimeout(() => {
      console.warn('No heartbeat received in 35 seconds. Reconnecting...');
      this.ws.terminate();
      this.Reconnect()
    }, 35000);
  }

  StartPing(){
    this.pingInterval = setInterval(() => {
      this.SendMessage({ type: 'ping' })
    }, 30000);
  }

  EnableHeartBeat(){
    this.SendMessage({type: 'enable_heartbeat'})
  }

  GenerateSignature(secret, message) {
    return crypto
      .createHmac('sha256', secret)
      .update(message)
      .digest('hex');
  }

  SendAuthentication(){
    const method    = 'GET';
    const timestamp = String(Math.floor(Date.now() / 1000));
    const path      = '/live';
    const signatureData = method + timestamp + path;
    const signature = this.GenerateSignature(this.API_SECRET, signatureData);

    this.SendMessage({
      type: 'auth',
      payload: {
        'api-key':  this.API_KEY,
        signature:  signature,
        timestamp:  timestamp
      }
    })
  }

  Reconnect(){
    if(this.ws){
      this.ws = new WebSocket(this.WEBSOCKET_URL);
      // this.SetListeners();
      this.EnableHeartBeat()
      this.StartPing();
    }
  }

  SetListeners(){
    this.ws.on('open', () => {
      this.isready = true;
      this.EnableHeartBeat();
      this.ResetHeartbeatTimer();

      // Start periodic ping
      // ── Subscribe to Public Channels ──────────────────────────────────────
      // Ticker data for BTCUSD and ETHUSD
      // subscribe(ws, 'v2/ticker', ['BTCUSD', 'ETHUSD']);

      // L1 Orderbook for BTCUSD
      // subscribe(ws, 'l1_orderbook', ['BTCUSD']);

      // 1-minute candlesticks (mark price for BTCUSD, LTP for ETHUSD)
      // subscribe(ws, 'candlestick_1m', ['BTCUSD']);
      this.Subscribe('ticker',["BTCUSD"])
      this.SendAuthentication();
    });

    this.ws.on('message', (data) => {
      const message = JSON.parse(data);

      switch (message.type) {
        case 'heartbeat':
          // Reset the watchdog timer on every heartbeat
          this.ResetHeartbeatTimer();
          console.log('Heartbeat received.');
          break;

        case 'pong':
          console.log('Pong received.');
          break;

        case 'success':
          if (message.message === 'Authenticated') {
            console.log('Authentication successful. Subscribing to private channels...');

            // ── Subscribe to Private Channels ───────────────────────────────
            // Order updates for all contracts
            // subscribe(ws, 'orders', ['all']);

            // Position updates for all contracts
            // subscribe(ws, 'positions', ['all']);
          }
          break;

        case 'v2/ticker':
          console.log('Ticker v2 update:', JSON.stringify(message, null, 2));
          break;

        case 'ticker':
          message.ts = new Date(message.ts/1000)
          console.log('Candlestick update:', JSON.stringify(message, null, 2));
          message.symbol = message.sy;
          const sockerserver = getWebSocketServer()
          if(message.sy){
            if(sockerserver && typeof sockerserver.to === "function"){
              sockerserver.to(message.symbol).emit('data',message)
            }else{
              console.log("socket server not ready")
            }
          }
          console.log('Ticker update:', JSON.stringify(message, null, 2));
          break;

        case 'l1_orderbook':
          console.log('L1 Orderbook update:', JSON.stringify(message, null, 2));
          break;

        case 'candlestick_1m':
          message.timestamp = new Date(message.timestamp/1000)
          message.candle_start_time = new Date(message.candle_start_time/1000)
          message.last_updated = new Date(message.last_updated/1000)
          console.log('Candlestick update:', JSON.stringify(message, null, 2));
          if(message.symbol){
            WebSocketServer.to(message.symbol).emit('data',message)
          }
          break;

        case 'orders':
          console.log('Order update:', JSON.stringify(message, null, 2));
          break;

        case 'positions':
          console.log('Position update:', JSON.stringify(message, null, 2));
          break;
        
        case 'mark_price':
          console.log('mark price update', JSON.stringify(message,null,2));

        default:
          console.log('Message received:', JSON.stringify(message, null, 2));
      }
    });

    this.ws.on('error', (error) => {
      console.error('WebSocket error:', error.message);
    });

    this.ws.on('close', (code, reason) => {
      console.warn(`WebSocket closed. Code: ${code}, Reason: ${reason}`);
      if (this.pingInterval) clearInterval(this.pingInterval);
      if (this.heartbeatTimer) clearTimeout(this.heartbeatTimer);

      // Auto-reconnect after 5 seconds
      console.log('Reconnecting in 5 seconds...');
      setTimeout(this.Reconnect, 5000);
    });

  }

  Subscribe(channel,symbols){
    const payload = {
      type: 'subscribe',
      payload: {
        channels: [
          {
            name: channel,
            symbols: symbols
          }
        ]
      }
    };
    this.SendMessage(payload)
    console.log(`Subscribed to channel: ${channel}, symbols: ${symbols}`);
  }

  UnSubscribe(channel,symbols){
    const payload = {
      type: 'unsubscribe',
      payload: {
        channels: [
          {
            name: channel,
            symbols: symbols
          }
        ]
      }
    };
    this.SendMessage(payload)
    console.log(`UnSubscribed to channel: ${channel}, symbols: ${symbols}`);
  }

}


// ─── Subscribe Helper ─────────────────────────────────────────────────────────
// function subscribe(ws, channel, symbols) {
//   const payload = {
//     type: 'subscribe',
//     payload: {
//       channels: [
//         {
//           name: channel,
//           symbols: symbols
//         }
//       ]
//     }
//   };
//   ws.send(JSON.stringify(payload));
//   console.log(`Subscribed to channel: ${channel}, symbols: ${symbols}`);
// }


// ─── Main WebSocket Client ────────────────────────────────────────────────────
function connectWebSocket() {
  

  // Heartbeat watchdog: reconnect if no heartbeat received within 35 seconds
  let heartbeatTimer = null;

  

  // Ping every 30 seconds to keep connection alive
  

  // ws.on('open', () => {
  //   console.log('WebSocket connection opened.');

  //   // Enable heartbeat
  //   enableHeartbeat(ws);
  //   resetHeartbeatTimer();

  //   // Start periodic ping
    

  //   // ── Subscribe to Public Channels ──────────────────────────────────────
  //   // Ticker data for BTCUSD and ETHUSD
  //   // subscribe(ws, 'v2/ticker', ['BTCUSD', 'ETHUSD']);

  //   // L1 Orderbook for BTCUSD
  //   // subscribe(ws, 'l1_orderbook', ['BTCUSD']);

  //   // 1-minute candlesticks (mark price for BTCUSD, LTP for ETHUSD)
  //   subscribe(ws, 'candlestick_1m', ['BTCUSD']);

  //   // ── Authenticate for Private Channels ────────────────────────────────
  //   // sendAuthentication(ws);
  // });
}

// ─── Start ────────────────────────────────────────────────────────────────────
// connectWebSocket();
let dataserver = new SockerServer()
module.exports = {dataserver}