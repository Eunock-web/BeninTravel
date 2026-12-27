import { Check } from "lucide-react";

export type Etape = 1 | 2 | 3;

const etapes = ["Voyageurs", "Récapitulatif et paiement", "Confirmation"];

function Etapes({ actuelle }: { actuelle: Etape }) {
    return (
        <ol className="etapes">
            {etapes.map((nom, index) => {
                const numero = index + 1;
                // La confirmation est la dernière étape : elle est faite dès qu'on y arrive.
                const faite = actuelle > numero || actuelle === etapes.length;
                const active = actuelle === numero;
                return (
                    <li
                        key={nom}
                        className={faite ? "etape-faite" : active ? "etape-active" : ""}
                        aria-current={active ? "step" : undefined}
                    >
                        <span className="numero">{faite ? <Check size={20} /> : numero}</span>
                        <span className="etape-nom">{nom}</span>
                    </li>
                );
            })}
        </ol>
    );
}

export default Etapes;
