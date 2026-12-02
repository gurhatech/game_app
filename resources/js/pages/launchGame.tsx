import Topbar from "@/components/Topbar";
import { usePage } from "@inertiajs/react";
export default function LaunchGame() {
    const { flash } = usePage<{ flash?: { url?: string, success?: string, error?: string } }>().props;

    if (!flash?.url) return;
    
    return (
        <div className="w-screen">
            <Topbar url="/" title="Welcome Back Hero51" />
            <iframe
                id="game_frame"
                src={flash?.url}
                title=""
                width="100%"
                allowFullScreen
                className="border-0"
            />
        </div>
    );
}
