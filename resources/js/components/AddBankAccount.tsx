import { useForm, usePage } from "@inertiajs/react";
import Button from "./Button"
import { FormEvent, ChangeEvent, useState } from "react";
import ErrorValidateMessage from "./ErrorValidateMessage";
import { Auth } from "@/types";
import ModelPopup from "./ui/Model/ModelPopup";
import Input from "./Input";
interface props {
    isOpen: boolean;
    onClose: () => void;
}

export default function AddBankAccount({ isOpen, onClose }: props) {
    const [open, setOpen] = useState<boolean>(isOpen)
    const { auth } = usePage<Auth>().props;
    const { data, setData, post, processing, errors } = useForm({
        user_id: auth.user.id,
        name: '',
        bank_account_no: '',
        bank_account_no_confirmation: '',
        ifsc: '',
        ifsc_confirmation: ''
    });

    const handleClick = (e: FormEvent) => {
        e.preventDefault();
        post('/add-bank-account', {
            onSuccess: () => {
                setOpen(false);
            }
        })
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        setData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    }

    return (
        <ModelPopup onClose={onClose} isOpen={open} title="Add Account Number">
            <form className="w-full flex flex-col items-center justify-center gap-4">
                <ErrorValidateMessage errors={Object.values(errors)} processing={processing} />
                <Input
                    placeholder="Enter your name."
                    value={data.name}
                    name="name"
                    type="text"
                    onChange={handleChange}
                    lable="Name:"
                />
                <Input
                    placeholder="Enter Account No."
                    value={data.bank_account_no}
                    name="bank_account_no"
                    type="text"
                    onChange={handleChange}
                    lable="Account No.:"
                />
                <Input
                    placeholder="Enter confirm Account No."
                    value={data.bank_account_no_confirmation}
                    name="bank_account_no_confirmation"
                    type="text"
                    onChange={handleChange}
                    lable="Confirm Account No.:"
                />

                <Input
                    onChange={handleChange}
                    lable="IFSC"
                    type="text"
                    placeholder="Enter IFSC code."
                    name="ifsc"
                    value={data.ifsc.toUpperCase()}
                />
                <Input
                    onChange={handleChange}
                    lable="Confirm IFSC:"
                    type="text"
                    placeholder="Enter confirm IFSC code."
                    name="ifsc_confirmation"
                    value={data.ifsc_confirmation.toUpperCase()}
                />
                <Button disabled={processing} style={{ width: "calc(90vw - 30px)",margin :"auto" }} onClick={handleClick} type="button" title={processing ? "processing..." : "Submit"} />
            </form>
        </ModelPopup>
    )
}