import type { InputHTMLAttributes } from "react";
import MessageErreur from "./MessageErreur";

type ChampTexteProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "onChange"> & {
    id: string;
    titre: string;
    /** Précision sous le champ, remplacée par l'erreur s'il y en a une. */
    aide?: string;
    erreur?: string;
    onChange?: (valeur: string) => void;
};

function ChampTexte({ id, titre, aide, erreur, onChange, ...attributs }: ChampTexteProps) {
    const idAide = `${id}-aide`;

    return (
        <div className="champ">
            <label htmlFor={id}>{titre}</label>
            <input
                id={id}
                aria-invalid={Boolean(erreur)}
                aria-describedby={erreur || aide ? idAide : undefined}
                onChange={(e) => onChange?.(e.target.value)}
                {...attributs}
            />
            {erreur ? (
                <MessageErreur id={idAide} texte={erreur} />
            ) : (
                aide && <span className="legende" id={idAide}>{aide}</span>
            )}
        </div>
    );
}

export default ChampTexte;
