import Topbar from "@/components/Topbar";
import AppLayout from "@/layout/AppLayout";
import { FormEvent, useEffect } from "react";
import { Link, router, useForm, usePage } from "@inertiajs/react";
import DownloadImage from "@/components/ui/DownloadImage";

function LeftComponent() {
    let time = 10 * 60;
    let interval: number | null = null;

    function updateTimer() {
        let minutes = Math.floor(time / 60);
        let seconds = time % 60;

        const timerElement = document.getElementById('timer');
        if (timerElement) {
            timerElement.innerText =
                `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
        }

        if (time <= 0) {
            clearInterval(interval || 0);
            interval = null;
            router.visit('/diposit');
            return
        }

        time--;
    }

    useEffect(() => {
        if (interval !== null) return;

        updateTimer();

        interval = setInterval(() => {
            updateTimer();
        }, 1000);

        return () => clearInterval(interval || 0);

    }, [])

    return (
        <p className="w-15 text-muted text-end" id="timer"></p>
    )
}

export default function QrCode({ }) {
    const params = new URLSearchParams(window.location.search);
    const amount = params.get('amount');
    const Order_id = params.get('Order_id')
    const {appUrl} = usePage().props;

    const {data,setData,post,processing,errors} = useForm({
        utr : '',
        Order_id
    });

    const handleSubmit = (e:FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        post('/send-utr',{
            onSuccess : () =>{

            }
        })
    }
    return (
        <AppLayout>
            <Topbar title="Payment" leftComponent={<LeftComponent />} />
            <div style={{ width: "100vw", minHeight: "calc(100vh - 60px)", padding: "25px 20px" }} className="w-full bg-slate-200 text-slate-900 flex flex-col gap-2 items-center">
                <div className="text-center">
                    <span className="text-sm">Amount Payable</span>
                    <br />
                    <span className="text-2xl text-blue-800 font-bold">₹{amount}</span>
                </div>
                <p className="text-sm text-center">Please fill in UTR after successful payment</p>
                <p className="text-sm text-center">Use Mobile Scan QR To Pay</p>
                <img style={{ boxShadow: "0px 0px 1px #999", borderRadius: "10px" }} width={150} src={`./images/qr/${amount}.webp`} alt="" />
                <button 
                className=" bg-blue-600 text-white px-4 py-[2px] rounded-sm cursor-pointer" 
                onClick={(e)=>{
                    e.preventDefault();
                    window.ReactNativeWebView?.postMessage(
                        JSON.stringify({
                            url:appUrl+`/images/qr/${amount}.webp` ,
                            type: "IMAGE_DOWNLOAD"
                        })
                    );
                }} 
                type="button" >save</button>
                <p className="text-sm text-center text-red-500 font-bold">Do note save QR codes for repeated payment,or the funds may not be credited.</p>
                {/* <div style={{ width: "calc(100vw - 40px)", boxShadow: "0px 0px 1px #999", borderRadius: "10px" }} className="bg-white h-40">d</div> */}
                <form onSubmit={handleSubmit} method="post" className="w-full">
                    <div style={{ boxShadow: "0px 0px 1px #999" }} className="w-full flex gap-2 bg-white px-2 py-2 rounded ">
                        <span className="font-bold"><b className="text-red-600 pr-1">*</b>UTR</span>
                        <input  
                        onChange={(e)=>setData(prev => ({...prev,utr:e.target.value}))}
                        value={data.utr}
                        className="w-full border-0 outline-0" 
                        type="text" 
                        placeholder="UTR/UPI Ref No/UPI Transaction ID" />
                    </div>
                    {errors.utr && <p className="text-red-500 px-1">{errors.utr}</p>}
                    <button type="submit" style={{ boxShadow: "2px 2px 5px #999", cursor: "pointer" }} className="mx-auto mt-2 w-full px-5 py-1 bg-blue-700 text-slate-200 rounded-sm hover:bg-blue-800" >{processing ? "processing.." : "Submit"}</button>
                </form>

            </div>

        </AppLayout>
    )
}