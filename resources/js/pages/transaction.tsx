import Topbar from "@/components/Topbar";
import TransactionList from "@/components/TransactionList";
import { WithdrawTransactionType } from "@/types";
import { useState } from "react";

interface props {
    transactions: WithdrawTransactionType[];
    transactionType: string;
}

export default function Transaction({ transactions, transactionType }: props) {
    const dayData = [1, 7, 30];
    const [index, setIndex] = useState<number>(0);

    const currentDate = new Date();

    const previousDate = new Date();
    previousDate.setDate(currentDate.getDate() - 30);
    return (
        <>
            <Topbar
                title={`${transactionType} Transaction`}
            />
            <div className="w-full">
                <div
                    style={{
                        borderBottom: "1px solid #999",
                        letterSpacing: "1px",
                    }}
                    className="w-full px-5 pt-2 pb-1"
                >
                    <div className="flex justify-between items-center">
                        {dayData &&
                            dayData.map((day, i) => (
                                <span
                                    key={i}
                                    onClick={() => setIndex(i)}
                                    className={`cursor-pointer reletive hover:text-amber-300 hover:active_day ${index === i ? "active_day text-amber-300" : ""}`}
                                >
                                    {day} Day
                                </span>
                            ))}
                    </div>
                    <div className="flex justify-between items-center mt-3">
                        <span className="text-[10px] text-secondary">
                            {previousDate.toLocaleDateString()}  to {currentDate.toLocaleDateString()}
                        </span>
                        <span className="text-[10px] text-secondary">
                            Total: ₹{transactions.reduce((sum, transaction) => sum + Number(transaction.amount), 0)}
                        </span>
                    </div>
                </div>
            </div>
            <div className="m-auto">
                {transactions.map((transaction, i) => (
                    <TransactionList transaction={transaction} type={transactionType} />
                ))}
            </div>
        </>
    );
}
