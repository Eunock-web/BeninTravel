import type { ReactNode } from "react";
import { Info } from "lucide-react";

/** Prévient qu'un service n'est pas encore ouvert, voir ouverture.ts */
function AvisFermeture({ titre, children }: { titre: string; children: ReactNode }) {
    return (
        <div className="avis-fermeture" role="note">
            <Info size={20} />
            <p><b className="font-semibold">{titre}</b> {children}</p>
        </div>
    );
}

export default AvisFermeture;
