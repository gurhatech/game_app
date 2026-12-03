import { useForm,Link } from "@inertiajs/react";
import Button from "./Button";
import Input from "./Input";
import { FormEvent } from "react";
import ErrorValidateMessage from "./ErrorValidateMessage";
import ModelPopup from "./ui/Model/ModelPopup";

interface props {
    onClose? : () => void,
    setShowPopup? : any,
    url? :string
}

export default function PopupRegister({onClose,setShowPopup,url} : props){
    // Ensure onClose is always a function
    const handleClose = onClose ? onClose : () => {};
    const {data,setData,post,processing,errors,reset,clearErrors} = useForm({
        mobile : "",
        otp : ""
    });

    const handleSubmit = (e : FormEvent)=>{
        e.preventDefault();
        post('/register',{
            onSuccess : ()=>{
                reset();
                clearErrors()
                setShowPopup(false)
            }
        })
    }

    const loginWithGuest = ()=>{
        post('/guest-login',{
            onSuccess:()=>{
                setShowPopup(false);
            }
        });
    }

    return (
        <ModelPopup onClose={handleClose} isOpen={true} url={url ?? ""} title="Welcome Back">
            <form className="w-full flex flex-col items-center justify-center gap-2">
                <ErrorValidateMessage errors={Object.values(errors)} processing={processing}/>
                <Input 
                onChange={(e)=>setData((prev)=>({...prev,mobile:e.target.value}))}
                value={data.mobile}
                type="number"
                placeholder="Enter mobile number" 
                lable="Mobile Number:" />
                <Input 
                onChange={(e)=>setData((prev)=>({...prev,otp:e.target.value}))}
                value={data.otp}
                type="number"
                placeholder="Enter vailid otp." 
                otpButton={true} 
                mobile={data.mobile}
                lable="OTP:" />
                 <Link className="w-full text-sm text-left text-muted mb-8" href="/login">You have already account?</Link>
                <Button disabled={processing} style={{width:"calc(90vw - 30px)", margin:"auto"}} onClick={handleSubmit} className="btn" type="submit" title={"Sign Up/Sign In"}/>
                <Button style={{width:"calc(90vw - 30px)", margin:"auto"}} onClick={loginWithGuest} className="btn-disable" type="button" title="Login With Guest"/>
            </form>
        </ModelPopup>
    )
}