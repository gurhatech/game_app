import FlashMessage from "@/components/FlashMessage";


export default function AdminLayout({ children }: { children?: React.ReactNode }) {
    return (
        <>
            <FlashMessage />
            <div className="absolute px-5 py-5 inset-0">{children}</div>
        </>
    )
}