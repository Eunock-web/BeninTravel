import type { SelectHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";

/** Liste déroulante au style de la maquette. */
function Liste({ children, ...attributs }: SelectHTMLAttributes<HTMLSelectElement>) {
    return (
        <div className="champ-liste">
            <select {...attributs}>{children}</select>
            <ChevronDown size={20} />
        </div>
    );
}

export default Liste;
