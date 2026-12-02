import Input from "@/components/Input";
import { useDebounce } from "@/hook/use-debounce";
import AdminLayout from "@/layout/AdminLayout";
import { WithdrawTransactionType } from "@/types";
import { Link, router, usePoll } from "@inertiajs/react";
import { MouseEvent, useEffect, useState } from "react";

interface withdrawsType {
    id: number,
    user_id: number,
    bank_account_id: number,
    Order_id: string,
    status: string,
    amount: string,
    payment_type: string,
    created_at: string,
    updated_at: string,
    user_name: string,
    bank_account_no: string,
    bank_ifsc: string,
    user_mobile: string,
    user_balance : string,
    withdrawable : number
}
interface props {
    withdraws : withdrawsType[];
    search: string;
}

export default function Withdraw({ withdraws, search }: props) {
    const [searchs, setSearch] = useState("");

    usePoll(5000);
    const handleClick = (e: any, withdrawId: number) => {
        e.preventDefault();
        router.post(`/admin/withdraw/${withdrawId}/edit`, { id: withdrawId });
    }

    const debounceValue = useDebounce(searchs);

    useEffect(() => {
        router.get('/admin/withdraw', { search : debounceValue }, {
            preserveState: true,
            replace: true,
            preserveScroll: true
        });
    }, [debounceValue]);
    return (
        <AdminLayout>
            <header className="flex gap-1.5 mb-10">
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin">All User</Link>
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/diposit">Diposit</Link>
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/withdraw">Withdraw</Link>
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/utr">UTR</Link>
            </header>
            <Input
                type="text"
                placeholder="search"
                name="search"
                value={searchs}
                onChange={(e) => setSearch(e.target.value)}
            />
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead className="bg-red-400">
                        <tr>
                            <th>Sr No.</th>
                            <th>Mobile No.</th>
                            <th>Bank Account</th>
                            <th>User Balance</th>
                            <th>Order Id</th>
                            <th>Withdrawable Status</th>
                            <th>Amount</th>
                            <th>Status</th>
                            <th>Created_at</th>
                            <th>Update</th>
                        </tr>
                    </thead>
                    <tbody>
                        {withdraws.map((withdraw, i) => (
                            <tr key={i} className="bg-bg-accent">
                                <td>{withdraw.id}</td>
                                <th>{withdraw.user_mobile}</th>
                                <th>{withdraw.bank_account_no + " | " + withdraw.bank_ifsc}</th>
                                <th>{withdraw.user_balance}</th>
                                <td>{withdraw.Order_id}</td>
                                <td>{withdraw.withdrawable || "No"}</td>
                                <td>{withdraw.amount || "NO"}</td>
                                <td>{withdraw.status}</td>
                                <td>{new Date(withdraw.created_at).toLocaleDateString('en-IN')}</td>
                                <td className={` cursor-pointer px-4 py-1 ${withdraw.status === "processing" ? "text-red-500" : "text-green-500"}`} onClick={(e) => handleClick(e, withdraw.id)}>{withdraw.status === "processing" ? "Processing" : "Success"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    )
}