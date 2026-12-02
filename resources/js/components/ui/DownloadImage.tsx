import { Download } from "lucide-react";

interface Props {
    image: string;
}

export default function DownloadImage({ image }: Props) {

    const handleDownload = async () => {
        try {
            const response = await fetch(image);
            const blob = await response.blob();

            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;
            link.download = "qr_code.png";

            document.body.appendChild(link);
            link.click();

            link.remove();
            window.URL.revokeObjectURL(url);

        } catch (error) {
            console.error("Image download failed", error);
        }
    };

    return (
        <button
            onClick={handleDownload}
            className="flex items-center text-sm gap-2 cursor-pointer bg-blue-600 text-white px-4 py-1 rounded-sm"
        >
            <Download size={18} />
            Save
        </button>
    );
}