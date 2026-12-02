import React, { useState } from "react";

interface ImageType
    extends React.ImgHTMLAttributes<HTMLImageElement> {
    src: string;
    alt: string;
    width?: number | string;
    height?: number | string;
    className?: string;
}

export default function Image({ src, alt, width = "100%", height, className, ...prop }: ImageType) {
    const [loading, setLoading] = useState<string>(src);
    const [error, setError] = useState<boolean>(false);
  
    return <div style={{ width: width, height: height, overflow: "hidden", borderRadius: "3px", position: "relative", background: "var(--bg-primary)" }} className={className}>
        {!loading &&
            <div className="absolute inset-0 animate-pulse bg-bg-first">
                <div className="h-full w-full bg-gradient-to-r from-bg-first via-bg-secondary to-from-bg-first"></div>
            </div>
        }

        <img
            style={{ objectFit: "cover" }}
            className={`h-full w-full transition-opacity duration-500 ${!loading ? "opacity-0" : "opacity-100"}`}
            width="100%"
            height="100%"
            loading="lazy"
            decoding="async"
            onError={() => {
                if (!error) {
                    setError(true)
                } else {
                    setError(false)
                }
            }}
            src={src} alt={alt}
            {...prop} />
    </div>
}