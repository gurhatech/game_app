import { useState,useEffect } from "react";

export function useDebounce<T>(value : T,delay = 500) : T{
    const [debounceValue,setDebounceValue] = useState(value);
    useEffect(()=>{
        let timeId = setTimeout(()=>{
            setDebounceValue(value)
        },delay)

        return () => clearTimeout(timeId);
    },[value])

    return debounceValue ;
}