import {io,Socket} from 'socket.io-client';
type CallbackFunction = (data:any) => void;

export let socketServer: Socket | null = null;
let rooms = new Map<string, Set<CallbackFunction>>()
let bufferedRequest = []

export function SocketInit(){
    console.log("socket init")
    socketServer = io('http://localhost:8000/');
    socketServer.on('connect', () => {
        console.log("socket Connected")
        SetupListeners()
        ClearBuffer()
    })
    socketServer.on('error', () => {
        console.log("Error")
    })
    socketServer.on("close", () => {
        console.log("Connection Close")
    })
    socketServer.on("disconnect",()=>{
        console.log("Disconnected")
    })
    return () => {
        socketServer.disconnect()
    }
}

export function IsSocketReady(){
    if(socketServer && socketServer.connected){
        return true
    }
    return false;
}

export function SendMessage(event:string,args:any){
    console.log(event)
    console.log(socketServer)
    if(!socketServer || !socketServer.connected){
        bufferedRequest.push({event,args})
        return 
    }
    socketServer.emit(event,args)
}

function ClearBuffer(){
    for(let i = 0; i < bufferedRequest.length; i++){
        SendMessage(bufferedRequest[i].event,bufferedRequest[i].args)
    }
    bufferedRequest = []
}

export function Subscribe(room:string,callback:CallbackFunction):Function{
    console.log(room)
    if(!rooms.has(room)){
        rooms.set(room,new Set());
        SendMessage('subscribe',{symbol: room});
    }
    rooms.get(room).add(callback);
    return () => {
        const callbacks = rooms.get(room);
        if(callbacks){
            console.log("delete callback")
            callbacks.delete(callback)
            if(callbacks.size == 0){
                rooms.delete(room)
                UnSubscribe(room);
            }
        }
    }
}

export function UnSubscribe(room:string):void{
    if(rooms.has(room)){
        if(rooms.get(room).size > 0){
            return;
        }
    }
    SendMessage('unsubscribe',{symbol: room})
}

function SetupListeners(){
    socketServer.on('data',(data) => {
        if(data.symbol && rooms.has(data.symbol)){
            rooms.get(data.symbol).forEach((callback) => callback(data))
        }
    })
}

