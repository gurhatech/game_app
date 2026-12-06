import { Link, router } from "@inertiajs/react";
import { useState } from "react";
import Image from "./ui/Image";
import Loader from "./ui/loader/Loader";

interface GameCardType {
    game_name?: string;
    game_img?: string;
    game_code?: string;
}

export default function GameCard({
    game_name,
    game_img,
    game_code,
}: GameCardType) {
    const [loading, setLoading] = useState<boolean>(false);
    const handleClick = (e: any) => {
        setLoading(true)
        e.preventDefault();
        router.post('/launch_game',{game_code},{
            onSuccess : ()=>{
                setLoading(false);
            },
            onError : () =>{
                setLoading(false);
            }
        })
    };
    if (loading) {
        return <div className="fixed z-[9999] opacity-75 inset-0 w-screen bg-bg-primary h-screen flex items-center justify-center">
            <Loader size={60}  />
        </div>
    }
    return (
        <Link className="" onClick={(e) => handleClick(e)}>
            <Image className="aspect-square" src={game_img || ''} alt={game_name || ''} />
        </Link>
    );
}
