import { Link } from "@inertiajs/react"
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import { WithdrawTransactionType } from "@/types";

export default function TransactionList({ transaction, type }: { transaction: WithdrawTransactionType, type: string }) {
    let c;
    switch (transaction.status) {
        case "processing":
            c = "text-muted"
            break;
        case "success":
            c = "text-green-500"
            break;
        case "pending":
            c = "text-muted"
            break;
        case "failed":
            c = "text-red-500"
            break;
        default:
            break;
    }

    return (
        <div key={transaction.id} style={{ boxShadow: "5px 2px 20px #222", position: "relative", margin: "5px 20px", width: "calc(100vw - 40px)" }}
            className="bg-bg-first pl-13 pr-5 py-1 rounded-xl">
            <div className="flex gap-4 justify-between items-center">
                <span className="text-[10px] text-[#c8787d]">{transaction.created_at}</span>
                <span><Link href="/support"><SupportAgentIcon className="text-muted scale-80" /></Link></span>
            </div>
            {type == "withdraw" ? (
                <>
                    <div className="flex gap-4 justify-between items-center">
                        <span className="text-[10px] text-slate-300">Order Id: {transaction.Order_id}</span>
                        <span className="text-muted text-[12px]">Withdraw: {transaction.amount}</span>
                    </div>
                    <div className="flex gap-4 justify-between items-center">
                        <span className="w-20 text-[10px] text-slate-300">Method: {transaction.payment_type}</span>
                        <p className="w-full text-right text-[10px]  tracking-[1px]">Status: <span className={c}>{transaction.status}</span></p>
                    </div>
                    <div style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)" }}>
                        {transaction.status == "failed" ? <CancelIcon className="text-red-600 scale-150" /> : <CheckCircleIcon className="text-green-500 scale-150" />}
                    </div>
                </>
            ) : (
                <>
                    <div className="flex gap-4 justify-between items-center">
                        <span className="text-[10px] text-slate-300">Order Id: {transaction.Order_id}</span>
                        <span className="text-muted text-[12px]">Cash: +{transaction.amount}</span>
                    </div>
                    <div className="flex gap-4 justify-between items-center">
                        <span className="text-[10px] text-slate-300">Method: {transaction.payment_type}</span>
                        <span className="text-slate-300 text-[12px]">Bonus: {Math.floor(transaction.amount * 18 / 100)}</span>
                    </div>
                    <div className="flex gap-4 justify-between items-center">
                        <span></span><p className="w-full text-right text-[10px] tracking-[1px]">Status: <span className={c}>{transaction.status}</span></p>
                    </div>
                    <div style={{ position: "absolute", top: "50%", left: "15px", transform: "translateY(-50%)" }}>
                        {transaction.status == "failed" ? <CancelIcon className="text-red-600 scale-150" /> : <CheckCircleIcon className="text-green-500 scale-150" />}
                    </div>
                </>
            )}
        </div>
    )
}