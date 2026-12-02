import UpdateUser from "@/components/admin/UpdateUser";
import Input from "@/components/Input";
import { useDebounce } from "@/hook/use-debounce";
import AdminLayout from "@/layout/AdminLayout";
import { DipositTransactionType } from "@/types";
import { Link, router, usePoll } from "@inertiajs/react";
import { useEffect, useState } from "react";


export default function Diposit({ diposits, s }: { diposits: DipositTransactionType[], s: string }) {
    const [search, setSearch] = useState<string>(s || "");
    const [status, setStatus] = useState<string>('pending');

    // Update diposit status and user balance
    const handleClick = (e: any, id: number) => {
        e.preventDefault();
        router.post(`/admin/diposit/${id}/edit`, { id });
    }

    usePoll(5000);

    // Search Functionnality 
    const debounceValue = useDebounce(search)
    useEffect(() => {
        router.get('/admin/diposit', { search: debounceValue, status }, {
            preserveState: true,
            preserveScroll: true,
            replace: true
        });
    }, [debounceValue])

    return (
        <AdminLayout>
            <div className="w-full lg:flex items-center justify-between">
                <header className="flex gap-1.5 mb-10">
                    <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin">All User</Link>
                    <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/diposit">Diposit</Link>
                    <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/withdraw">Withdraw</Link>
                    <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/utr">UTR</Link>

                </header>
                <div className="flex">
                    <Input onChange={(e) => setSearch(e.target.value)}
                        value={search}
                        width={200}
                        placeholder="Search UTR/Order Id"
                        name="query"
                        type="text" />
                    <button onClick={() => setStatus('pending')} className="cursor-pointer px-3 py-3 bg-blue-500 ouline-o border-0">Pending</button>
                    <button onClick={() => setStatus("success")} className="cursor-pointer px-3 py-3 bg-slate-500 ouline-o border-0">Success</button>
                </div>
            </div>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead className="bg-red-400">
                        <tr>
                            <th>Sr No.</th>
                            <th>Mobile No.</th>
                            <th>User Balance</th>
                            <th>Order Id</th>
                            <th>UTR</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Wager Amount</th>
                            <th>Update</th>
                        </tr>
                    </thead>
                    <tbody>
                        {diposits.map((diposit, i) => (
                            <tr key={i} className="bg-bg-accent">
                                <td>{diposit.id}</td>
                                <th>{diposit.user.mobile}</th>
                                <th>{diposit.user.balance}</th>
                                <td>{diposit.Order_id}</td>
                                <td>{diposit.utr || "No"}</td>
                                <td>{diposit.amount || "NO"}</td>
                                <td>{diposit.status}</td>
                                <td>{diposit.wager_amount}</td>
                                <td className={` cursor-pointer ${diposit.status === "pending" ? "text-red-500" : "text-green-500"}`} onClick={(e) => handleClick(e, diposit.id)}>{diposit.status === "pending" ? "Processed" : "Approve"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    )
}