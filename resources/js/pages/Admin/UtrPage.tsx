import Button from "@/components/Button";
import Input from "@/components/Input";
import AdminLayout from "@/layout/AdminLayout";
import { Link, useForm } from "@inertiajs/react";
import { MouseEvent } from "react";

interface Utrs {
    id : number;
    utr : string ;
    status : number
}


export default function UtrPage({utrs} : {utrs : Utrs[]}) {
    const {data,setData,post,processing,reset} = useForm({
        status : 1,
        utr : ""
    });

    const handleClick = (e:MouseEvent<HTMLButtonElement>) =>{
        e.preventDefault();
        post('/admin/utr/add',{
            onSuccess : ()=>{
                reset();
            }
        });
    }
    return (
        <AdminLayout>
            <header className="flex gap-1.5 mb-10">
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin">All User</Link>
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/diposit">Diposit</Link>
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/withdraw">Withdraw</Link>
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/utr">UTR</Link>
            </header>
            <form className="w-full flex ">
                <Input type="number" placeholder="Enter UTR" name="utr" value={data.utr} onChange={(e)=>setData('utr',e.target.value)} />
                <select onChange={(e)=>setData('status',Number(e.target.value))} className="bg-black border-0 outline-0" name="status">
                    <option  value={1}>Success</option>
                    <option value={0}>Pending</option>
                </select>
                <button onClick={handleClick} className="px-4 py-1 bg-blue-500 rounded-2xl cursor-pointer hover:bg-blue-700">{processing ? "Adding..." : "Add"}</button>
            </form>
            <div className="w-full overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead className="bg-red-400">
                        <tr>
                            <th>Sr No.</th>
                            <th>UTR</th>
                            <th>status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {utrs.map((utr,i)=>(
                        <tr key={i}>
                            <td>{utr.id}</td>
                            <td>{utr.utr}</td>
                            <td>{utr.status === 1 ? "Success" : "Pending"}</td>
                        </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </AdminLayout>
    )
}