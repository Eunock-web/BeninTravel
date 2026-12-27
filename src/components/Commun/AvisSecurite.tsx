import { CircleAlert } from "lucide-react";
import { CONSEILS_AUX_VOYAGEURS } from "../../data/liens";

/** Rappel affiché pour les séjours dans le nord. */
function AvisSecurite({ action, className = "" }: { action: "réserver" | "payer"; className?: string }) {
    return (
        <div className={`avis-securite ${className}`}>
            <CircleAlert size={20} />
            <span>
                Le nord du Bénin fait l’objet d’avis de sécurité officiels.{" "}
                <a href={CONSEILS_AUX_VOYAGEURS}>Consultez-les avant de {action}</a>.
            </span>
        </div>
    );
}

export default AvisSecurite;
