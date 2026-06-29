import { useState } from "react";
import useData from "../hooks/useData";
import NumberTicker from "./numberticker";

export default function SymbolPrice({symbol,property}){
    const [value, setValue] = useState();
    useData(symbol,handlePriceUpdate)
    function handlePriceUpdate(data){
        if(data.d){
            if(data.d[0]){
                let price_info = data.d[0]
                if(price_info.m){
                    data.price = Number(price_info.m).toFixed(2)
                }
                if(price_info.m24hc){
                    data.changein24h = Number(price_info.m24hc).toFixed(2) 
                }
                if(price_info.to && price_info.to.length > 1){
                    data.turnoverin24h = Number(price_info.to[1]).toFixed(2)
                }
                if(property == "price"){
                    setValue(data.price)
                }else if(property == "changein24h"){
                    setValue(data.changein24h)
                }else if(property == "turnonverin24h"){
                    setValue(data.turnoverin24h)
                }
            }
        }
    }
   
    return <>
    <NumberTicker value={value}/>
    </>

}