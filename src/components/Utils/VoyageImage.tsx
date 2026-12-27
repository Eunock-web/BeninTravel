import { useState } from "react";
import { ImageOff } from "lucide-react";

type VoyageImageProps = {
    src?: string;
    alt: string;
    className?: string;
    onClick?: () => void;
    /** N'affiche rien (au lieu d'un visuel de remplacement) si l'image est indisponible. */
    hideOnError?: boolean;
};

function VoyageImage({ src, alt, className = "", onClick, hideOnError = false }: VoyageImageProps) {
    const [failedSrc, setFailedSrc] = useState<string | null>(null);

    if (!src || failedSrc === src) {
        if (hideOnError) return null;
        return (
            <div
                role="img"
                aria-label={alt}
                className={`${className} flex items-center justify-center bg-gray-100 text-gray-400`}
                onClick={onClick}
            >
                <ImageOff size={32} />
            </div>
        );
    }

    return <img src={src} alt={alt} className={className} onClick={onClick} onError={() => setFailedSrc(src)} />;
}

export default VoyageImage
