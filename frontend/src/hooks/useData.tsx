import { useEffect } from "react";
import { Subscribe } from "../services/Socket.service";

export default function useData(symbol, callback){
    useEffect(() => {
        const unSubscribe = Subscribe(symbol,callback)
        return () => {
            unSubscribe()
        }
    },[symbol])
}