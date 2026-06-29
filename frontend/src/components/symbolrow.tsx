import { useState } from "react";
import useData from "../hooks/useData";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import SymbolPrice from "./symbolprice";
import NumberTicker from "./numberticker";


export default function SymbolRow({coin}){
    const [data,setData] = useState<any>()
    useData(coin.symbol,handleData)
    function handleData(data){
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
            }
        }
        setData(data)
    }

    return <>
        {data ? <tr key={coin.name} className="hover:bg-blue-100 transition">
            <td className="py-3 px-2 flex items-center gap-3 min-w-[180px]">
                <span className={`w-8 h-8 flex items-center justify-center rounded-full ${coin.color}`}>
                    <FontAwesomeIcon icon={coin.icon} className="text-white text-lg" />
                </span>
                <div>
                    <div className="font-semibold text-base leading-tight">{coin.name}</div>
                    <div className="text-xs text-gray-500 font-mono">{coin.symbol}</div>
                </div>
            </td>
            <td className={`py-3 px-2 font-semibold`}>${<NumberTicker value={data.price}/>}</td>
            <td className={`py-3 px-2 font-semibold ${data.changein24h > 0 ? 'text-green-500' : 'text-red-500'}`}>{<NumberTicker value={data.changein24h}/>}</td>
            <td className={`py-3 px-2`}>{<NumberTicker value={data.turnoverin24h}/>}</td>
            <td className="py-3 px-2">{coin.chart}</td>
        </tr> : <tr><td className="text-center" colSpan={5}>Loading...</td></tr>}
        
    </>

}