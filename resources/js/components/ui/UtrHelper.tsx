import { useForm } from "@inertiajs/react";
import Button from "../Button";
import Input from "../Input";
import ModelPopup from "./Model/ModelPopup";
import { MouseEvent } from "react";
import ErrorValidateMessage from "../ErrorValidateMessage";


interface props {
    isOpen : boolean ;
    onClose : () => void ;
    setIsOpen : any ;
}
export default function UtrHelper({isOpen,onClose,setIsOpen} : props){
    const {data,setData,post,processing,errors,reset} = useForm({
        utr : "",
        Order_id : ""
     });

     const handleClick = (e:MouseEvent<HTMLButtonElement>) =>{
        e.preventDefault();
        post("/utr-help",{
            onSuccess : ()=>{
                setIsOpen(false);
                reset();
            }
        })
     }

    return (
        <ModelPopup title="Diposit Help" isOpen={isOpen} onClose={onClose} >
            <ErrorValidateMessage processing={processing} errors={Object.values(errors)} />
            <Input 
            placeholder="Enter Your UTR" 
            name="utr"
            type="text"
            value={data.utr}
            onChange={(e)=>setData('utr',e.target.value)}
            lable="UTR:" />
            <Input 
            placeholder="Enter Your Order Id"
            name="Order_id" 
            type="text"
            value={data.Order_id}
            onChange={(e)=>setData('Order_id',e.target.value)}
            lable="Order Id:" />
            <Button disabled={processing} onClick={handleClick} type="button" title="Add UTR" />
        </ModelPopup>
    )
}