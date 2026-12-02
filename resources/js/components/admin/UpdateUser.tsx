import { useForm } from "@inertiajs/react";
import { MouseEvent } from "react";
import Button from "../Button";
import ErrorValidateMessage from "../ErrorValidateMessage";
import Input from "../Input";
import ModelPopup from "../ui/Model/ModelPopup";


export default function UpdateUser({onClose,isOpen,userId,setIsOpen} : {onClose : () => void,isOpen:boolean,userId?:number,setIsOpen:any}){
    const {data,setData,post,processing,errors} = useForm({
        amount : 100 
    });

    const handleClick = (e:MouseEvent<HTMLButtonElement>)=>{
        e.preventDefault();
        post(`/admin/${userId}/edit`,{
            onSuccess : () =>{
                setIsOpen(false);
            }
        })
    }
    return (
        <ModelPopup onClose={onClose} isOpen={isOpen} title="Update User Balance">
                    <form className="w-full flex flex-col items-center justify-center gap-4">
                        <ErrorValidateMessage errors={Object.values(errors)} processing={processing} />
                        <Input
                            placeholder="Enter your name."
                            value={data.amount}
                            name="amount"
                            type="number"
                            onChange={(e)=>setData('amount',Number(e.target.value))}
                            lable="Name:"
                        />
                        <Button disabled={processing} style={{ width: "calc(90vw - 30px)",margin :"auto" }} onClick={handleClick} type="button" title={processing ? "processing..." : "Add Balance"} />
                    </form>
                </ModelPopup>
    )
}