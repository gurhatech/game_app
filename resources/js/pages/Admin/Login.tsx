import Button from "@/components/Button";
import ErrorValidateMessage from "@/components/ErrorValidateMessage";
import Input from "@/components/Input";
import AdminLayout from "@/layout/AdminLayout";
import { useForm } from "@inertiajs/react";
import { MouseEvent } from "react";


export default function Login(){
    const {data,setData,post,processing,errors} = useForm({
        email : '',
        password : ''
    });

    const handleLoginClick = (e:MouseEvent<HTMLButtonElement>)=>{
        e.preventDefault();
        post('/admin/loginhanler',{
            onSuccess : () =>{

            }
        })
    }
    return (
        <AdminLayout>
            <div className="w-full min-h-screen flex items-center justify-center">
                <ErrorValidateMessage errors={Object.values(errors)} processing={processing} />
                <form className="w-full flex flex-col gap-4">
                <h1 className="text-2xl text-center">Admin Login</h1>
                <Input
                lable="Email"
                placeholder="Enter your email"
                name="email"
                type="text"
                value={data.email}
                onChange={(e)=>setData((prev)=>({...prev,email:e.target.value}))}
                 />
                <Input 
                placeholder="Enter your password"
                lable="Password:"
                name="password"
                type="password"
                value={data.password}
                onChange={(e)=>setData((prev)=>({...prev,password:e.target.value}))}
                 />
                <Button onClick={handleLoginClick} type="button" title={processing ? "processing" : "Login"} />
            </form>
            </div>
        </AdminLayout>
    )
}