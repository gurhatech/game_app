import React, { type MouseEvent } from "react"
import CloseIcon from '@mui/icons-material/Close';
import { Link } from "@inertiajs/react";

interface ModelPopupType {
    isOpen: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
    footer?: React.ReactNode;
    closeOnOutsideClick?: boolean;
    url : string ;
}

export default function ModelPopup({ isOpen, onClose, title, children, footer, closeOnOutsideClick = true,url }: ModelPopupType) {
    if (!isOpen) return null;

    const handleClick = (e: MouseEvent<HTMLDivElement>) => {
        if (e.target === e.currentTarget && closeOnOutsideClick) {
            onClose();
        }
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            onClick={handleClick}
            style={{ background: "rgba(0,0,0,0.9)"}}
            className="flex items-center z-[999] justify-center fixed left-0 right-0 top-0 w-screen min-h-screen ">
            <div style={{ border: "2px solid var(--text-muted)" }} className="w-[90%] max-h-[95vh] bg-bg-primary flex flex-col items-center justify-center gap-4 bg-bg-primary p-3 rounded-2xl">
                <div className="w-full flex items-center justify-between">
                    {title ? <h1 className="text-center text-slate-200 grow text-xl">{title}</h1> : <div />}
                    {url ? <Link href={url}><span onClick={onClose} className="text-xl cursor-pointer"><CloseIcon /></span></Link> : <span onClick={onClose} className="text-xl cursor-pointer"><CloseIcon /></span> }
                </div>
                {children}
                {footer && (
                    <div className="w-full">
                        {footer}
                    </div>
                )}
            </div>
        </div>
    )
}