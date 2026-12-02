import Profile from "@/components/Profile";
import Slider from "@/components/Slider";
import { Head, usePage,router, usePoll} from "@inertiajs/react";
import Tab from "@/components/tab";
import Gamelogo from "@/components/Gamelogo";
import Allouncement from "@/components/Allouncement";
import GameLobby from "@/components/GameLobby";
import PopupRegister from "@/components/PopupRegister";
import { useEffect, useState,useRef } from "react";
import { Auth } from "@/types";
import AppLayout from "@/layout/AppLayout";

export default function Welcome() {
    const {auth} = usePage<Auth>().props;
    const [showPopup,setShowPopup] = useState<boolean>(false);

     const isCalled = useRef(false);

     usePoll(10000);

    useEffect(() => {
        if (isCalled.current) return;

        isCalled.current = true;

        router.reload({
            only: ['auth'],
        });

    }, []);

    const onClose = ()=>{
        setShowPopup(false);
    }

    useEffect(()=>{
        const timeId = setTimeout(() => {
            if(!auth.user){
                setShowPopup(true);
            }
        }, 3000);
        return ()=> clearTimeout(timeId);
    },[]);

    return (
        <AppLayout>
            <Head title="Welcome" />
            {showPopup && <PopupRegister onClose={onClose} setShowPopup={setShowPopup}/>}
            <div id="h">
                <Gamelogo />
                <Slider />
                <Allouncement />
                <Profile />
                <GameLobby />
                <Tab />
            </div>
        </AppLayout>
    );
}
