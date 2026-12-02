import { Link } from "@inertiajs/react";
import { useForm } from "@inertiajs/react";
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
    const { data, setData, post, processing } = useForm({
        game_code: game_code,
    });
    const handleClick = (e: any) => {
        setLoading(true)
        e.preventDefault();
        post('/launch_game', {
            onSuccess: () => {
                // console.log('game launch Successfully');
                setLoading(false);
            },
            onError: () => {
                setLoading(false);
            }
        });
    };
    if (loading) {
        return <div className="fixed z-[9999] opacity-25 inset-0 w-screen bg-bg-primary h-screen flex items-center justify-center">
            <Loader size={60}  />
        </div>
    }
    return (
        <Link className="" onClick={(e) => handleClick(e)}>
            <Image className="aspect-square" src={game_img || ''} alt={game_name || ''} />
            <p className="text-center text-[12px]">{game_name}</p>
        </Link>
    );
}
