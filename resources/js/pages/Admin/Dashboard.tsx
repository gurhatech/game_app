import UpdateUser from "@/components/admin/UpdateUser";
import AdminLayout from "@/layout/AdminLayout";
import { User } from "@/types";
import { Link } from "@inertiajs/react";
import { useState } from "react";


export default function Dashboard({ users }: { users: User[] }) {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [userId, setUserId] = useState<number | null>(null);
    const handleClick = (e: any, id: number) => {
        e.preventDefault();
        setIsOpen(true);
        setUserId(id);
    }

    const onClose = () => {
        setIsOpen(false);
    }
    return (
        <AdminLayout>
            <UpdateUser onClose={onClose} isOpen={isOpen} userId={userId || 0} setIsOpen={setIsOpen} />
            <header className="flex gap-1.5 mb-10">
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin">All User</Link>
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/diposit">Diposit</Link>
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/withdraw">Withdraw</Link>
                <Link className="px-4 py-2 rounded-2xl bg-bg-accent" href="/admin/utr">UTR</Link>

            </header>
            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}
                    <thead className="bg-red-400">
                        <tr>
                            <th>Sr No.</th>
                            <th>Name</th>
                            <th>Mobile No.</th>
                            <th>Balance</th>
                            <th>withdraw status</th>
                            <th>verify_at</th>
                            <th>Update</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user, i) => (
                            <tr key={i} className="bg-bg-accent">
                                <th>{user.id}</th>
                                <td>{user.name}</td>
                                <td>{user.mobile || "NO"}</td>
                                <td>{user.balance}</td>
                                <td>{user.withdrawable === 0 ? "Inactive" : "Active"}</td>
                                <td>{user.verify_at || "No"}</td>
                                <td className="text-blue-500" onClick={(e) => handleClick(e, user.id)}>Edit</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AdminLayout>
    )
}